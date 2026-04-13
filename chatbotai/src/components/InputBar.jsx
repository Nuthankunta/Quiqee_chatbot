import React from 'react';

export default function InputBar({ value, onChange, onSubmit, disabled }) {
  return (
    <form
      className="input-row"
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit();
      }}
      style={{ flex: 1 }}
    >
      <input
        className="input-field"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="💬 Type your message..."
        autoFocus
        style={{ flex: 1 }}
      />
      <button className="button" type="submit" disabled={disabled || !value.trim()}>
        📤 Send
      </button>
    </form>
  );
}
