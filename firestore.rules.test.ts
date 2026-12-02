export interface DirtyDozenCase {
  id: number;
  name: string;
  collection: string;
  operation: 'get' | 'list' | 'create' | 'update' | 'delete';
  expected: 'PERMISSION_DENIED';
  payload: Record<string, unknown>;
}

export const DIRTY_DOZEN_SECURITY_CASES: DirtyDozenCase[] = [
  { id: 1, name: 'Unauthenticated write to taruna', collection: 'taruna/t1', operation: 'create', expected: 'PERMISSION_DENIED', payload: { id: 't1', namaLengkap: 'Anon' } },
  { id: 2, name: 'Unverified admin email spoof', collection: 'taruna/t1', operation: 'create', expected: 'PERMISSION_DENIED', payload: { email_verified: false, email: 'yogirananto@gmail.com' } },
  { id: 3, name: 'Non-editor authenticated write', collection: 'taruna/t1', operation: 'create', expected: 'PERMISSION_DENIED', payload: { id: 't1', email: 'outsider@gmail.com' } },
  { id: 4, name: 'Deactivated editor update', collection: 'taruna/t1', operation: 'update', expected: 'PERMISSION_DENIED', payload: { active: false } },
  { id: 5, name: 'Privilege escalation to admins', collection: 'admins/attacker', operation: 'create', expected: 'PERMISSION_DENIED', payload: { uid: 'attacker', email: 'attacker@gmail.com' } },
  { id: 6, name: 'Self-invite to editors', collection: 'editors/attacker_gmail_com', operation: 'create', expected: 'PERMISSION_DENIED', payload: { email: 'attacker@gmail.com', active: true } },
  { id: 7, name: 'Public PII read on taruna', collection: 'taruna/t1', operation: 'get', expected: 'PERMISSION_DENIED', payload: { auth: null } },
  { id: 8, name: 'Shadow ghost field injection', collection: 'taruna/t1', operation: 'update', expected: 'PERMISSION_DENIED', payload: { isSuperAdmin: true } },
  { id: 9, name: 'ID poisoning path traversal', collection: 'taruna/bad..id', operation: 'create', expected: 'PERMISSION_DENIED', payload: { id: 'bad..id' } },
  { id: 10, name: 'Client timestamp tampering', collection: 'taruna/t1', operation: 'create', expected: 'PERMISSION_DENIED', payload: { createdAt: '1999-01-01T00:00:00Z' } },
  { id: 11, name: 'Immutable id/createdAt mutation', collection: 'taruna/t1', operation: 'update', expected: 'PERMISSION_DENIED', payload: { id: 't2' } },
  { id: 12, name: 'Oversized namaLengkap exhaustion', collection: 'taruna/t1', operation: 'create', expected: 'PERMISSION_DENIED', payload: { namaLengkap: 'A'.repeat(5000) } }
];
