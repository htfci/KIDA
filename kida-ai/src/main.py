from fastapi import FastAPI, Body, HTTPException, status
from pydantic import BaseModel
from enum import Enum
from transformers import AutoModelForCausalLM, AutoTokenizer
import torch


app = FastAPI()


class AiFileProcessTask(str, Enum):
    SUMMARIZE = "SUMMARIZE"
    EXTRACT_IDENTIFIERS = "EXTRACT_IDENTIFIERS"
    FILL_GAPS = "FILL_GAPS"
    COMPARE = "COMPARE"

class AiFileProcessDto(BaseModel):
    content: str
    task: AiFileProcessTask | None = None
    user_id: str | None = None



# load model and tokenizer outside of the endpoint to avoid reloading on every request
model_id = "Qwen/Qwen2.5-1.5B-Instruct"

model = AutoModelForCausalLM.from_pretrained(
    model_id,
    dtype="auto",
    device_map="auto"
)

tokenizer = AutoTokenizer.from_pretrained(model_id)

model.eval()

@app.post(path="/summarize", status_code=status.HTTP_200_OK,)
def execute_task(dto: AiFileProcessDto = Body(...)) -> str:

    if not dto.content or not dto.content.strip():
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Content is empty.",
        )

    print(f"Content length: {len(dto.content)} tekens")

    messages = [
        {
            "role": "system",
            "content": (
                "You are a helpful AI assistant. "
                "Summarize the provided text clearly and concisely. "
                "Preserve the most important information. "
                "Do not invent information. "
                "Respond in the same language as the input text."
            ),
        },
        {
            "role": "user",
            "content": dto.content,
        },
    ]

    text = tokenizer.apply_chat_template(
        messages,
        tokenize=False,
        add_generation_prompt=True,
    )

    model_inputs = tokenizer(
        [text],
        return_tensors="pt",
    ).to(model.device)

    with torch.inference_mode():
        generated_ids = model.generate(
            **model_inputs,
            max_new_tokens=512,
            do_sample=False,
            pad_token_id=tokenizer.eos_token_id,
        )

    input_length = model_inputs.input_ids.shape[1]
    generated_ids = generated_ids[:, input_length:]

    summary_text = tokenizer.batch_decode(
        generated_ids,
        skip_special_tokens=True,
    )[0]

    return summary_text

