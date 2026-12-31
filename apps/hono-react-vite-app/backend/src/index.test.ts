import { expect, it } from 'vitest';
import app from './index';

const post = (author: string, content: string) =>
	app.request('/api/messages', {
		method: 'POST',
		headers: { 'Content-Type': 'application/json' },
		body: JSON.stringify({ author, content }),
	});

it('lists a submitted message with trimmed fields', async () => {
	const res = await post(' Alice ', ' Hello ');
	expect(res.status).toBe(200);
	const result = await app.request('/api/messages');
	expect(await result.json()).toContainEqual(
		expect.objectContaining({ author: 'Alice', content: 'Hello' }),
	);
});

it('rejects an empty message', async () => {
	expect((await post('Alice', '')).status).toBe(400);
});
