export class ReasoningSummary {
    parts = new Map();
    append(index, text) {
        const part = this.parts.get(index) ?? { text: '', completed: false };
        part.text += text;
        this.parts.set(index, part);
    }
    complete(index, text) {
        if (!text)
            return;
        const part = this.parts.get(index) ?? { text: '', completed: false };
        // Preserve a longer streamed part when the snapshot contains only its prefix.
        if (!part.text.startsWith(text))
            part.text = text;
        part.completed = true;
        this.parts.set(index, part);
    }
    completeFromItem(item) {
        if (!Array.isArray(item.summary))
            return;
        for (const [index, value] of item.summary.entries()) {
            const final = value?.text;
            if (typeof final !== 'string' || !final)
                continue;
            const part = this.parts.get(index);
            if (!part)
                this.parts.set(index, { text: final, completed: false });
            else if (!part.completed && final.startsWith(part.text))
                part.text = final;
        }
    }
    get text() {
        return [...this.parts.entries()]
            .sort(([a], [b]) => a - b)
            .map(([, part]) => part.text)
            .filter(text => text.length > 0)
            .join('\n\n');
    }
}
