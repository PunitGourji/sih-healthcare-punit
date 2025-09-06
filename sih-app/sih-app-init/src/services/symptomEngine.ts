export type TriageResult = {
  severity: 'high' | 'medium' | 'low' | 'unknown';
  advice: string;
};

export function basicTriage(text: string): TriageResult | null {
  if (!text) return null;

  const t = text.toLowerCase().trim();

  // High severity
  if (t.includes('chest') && t.includes('pain')) {
    return {
      severity: 'high',
      advice: 'Seek emergency care immediately (call local emergency services).',
    };
  }

  // Medium severity: high fever
  const feverMatch = t.match(/(\d{2,3})/); // match numbers like 101, 104
  const feverTemp = feverMatch ? parseInt(feverMatch[1], 10) : null;

  if (t.includes('fever') && (t.includes('high') || (feverTemp && feverTemp >= 103))) {
    return {
      severity: 'medium',
      advice: 'Consider seeing a doctor soon.',
    };
  }

  // Low severity: mild symptoms
  if (t.includes('fever') || t.includes('cough') || t.includes('cold')) {
    return {
      severity: 'low',
      advice: 'Rest, hydrate, and monitor symptoms. Consult a doctor if it worsens.',
    };
  }

  // Unknown
  return {
    severity: 'unknown',
    advice: 'Please consult a doctor for an accurate diagnosis.',
  };
}
