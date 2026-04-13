import React from 'react';

export default function MicButton({ onRecord, disabled }) {
  return (
    <button className="mic-button" onClick={onRecord} disabled={disabled} title="🎤 Record voice input (stub)">
      🎤
    </button>
  );
}
