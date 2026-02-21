package com.habitracker.dto;

public class ToggleCompletionResponse {

    private boolean completed;
    private CompletionResponse completion;

    public ToggleCompletionResponse(boolean completed, CompletionResponse completion) {
        this.completed = completed;
        this.completion = completion;
    }

    public boolean isCompleted() {
        return completed;
    }

    public CompletionResponse getCompletion() {
        return completion;
    }
}
