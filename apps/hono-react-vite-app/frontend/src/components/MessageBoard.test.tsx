import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, expect, it, vi } from 'vitest';
import { MessageForm } from './MessageForm';
import { MessageList } from './MessageList';

afterEach(() => {
	cleanup();
	vi.unstubAllGlobals();
});

function renderBoard() {
	const client = new QueryClient({
		defaultOptions: { queries: { retry: false, gcTime: 0 } },
	});
	render(
		<QueryClientProvider client={client}>
			<MessageForm />
			<MessageList />
		</QueryClientProvider>,
	);
}

it('投稿後に一覧を再取得して新しいメッセージを表示する', async () => {
	const user = userEvent.setup();
	const message = { id: '1', author: 'Alice', content: 'Hello', timestamp: 1 };
	const fetchMock = vi
		.fn()
		.mockResolvedValueOnce(Response.json([]))
		.mockResolvedValueOnce(Response.json({ success: true, message }))
		.mockResolvedValueOnce(Response.json([message]));
	vi.stubGlobal('fetch', fetchMock);
	renderBoard();

	await screen.findByText('まだメッセージがありません');
	await user.type(screen.getByLabelText('名前'), ' Alice ');
	await user.type(screen.getByLabelText('メッセージ'), ' Hello ');
	await user.click(screen.getByRole('button', { name: /投稿する/ }));

	await screen.findByText('Hello');
	expect(fetchMock).toHaveBeenNthCalledWith(
		2,
		expect.stringMatching(/\/api\/messages$/),
		expect.objectContaining({
			method: 'POST',
			body: JSON.stringify({ author: 'Alice', content: 'Hello' }),
		}),
	);
});

it('一覧の取得失敗を空の一覧と区別する', async () => {
	vi.stubGlobal(
		'fetch',
		vi.fn().mockResolvedValue(new Response(null, { status: 500 })),
	);
	renderBoard();
	await screen.findByText('メッセージの取得に失敗しました');
	expect(screen.queryByText('まだメッセージがありません')).toBeNull();
});
