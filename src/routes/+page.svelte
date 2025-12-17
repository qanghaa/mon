<script lang="ts">
	import QRGenerator from '$lib/components/QRGenerator.svelte';
	import BalanceCheck from '$lib/components/BalanceCheck.svelte';

	let activeTab: 'qr' | 'balance' = 'qr';
</script>

<svelte:head>
	<title>VietQR Payment App</title>
	<link rel="preconnect" href="https://fonts.googleapis.com" />
	<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="anonymous" />
	<link
		href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap"
		rel="stylesheet"
	/>
</svelte:head>

<main>
	<header>
		<h1>💳 VietQR Payment</h1>
		<p>Tạo mã QR chuyển khoản & Kiểm tra số dư</p>
	</header>

	<nav class="tabs">
		<button class:active={activeTab === 'qr'} onclick={() => (activeTab = 'qr')}>
			📱 Tạo mã QR
		</button>
		<button class:active={activeTab === 'balance'} onclick={() => (activeTab = 'balance')}>
			💰 Kiểm tra số dư
		</button>
	</nav>

	<section class="content">
		{#if activeTab === 'qr'}
			<QRGenerator />
		{:else}
			<BalanceCheck />
		{/if}
	</section>

	<footer>
		<p>
			Sử dụng <a href="https://github.com/xuannghia/vietnam-qr-pay" target="_blank">vietnam-qr-pay</a
			>
			&
			<a href="https://github.com/CookieGMVN/MBBank" target="_blank">MBBank</a>
		</p>
	</footer>
</main>

<style>
	:global(*) {
		margin: 0;
		padding: 0;
		box-sizing: border-box;
	}

	:global(body) {
		font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
		background: linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%);
		min-height: 100vh;
		color: white;
	}

	main {
		min-height: 100vh;
		padding: 2rem;
		display: flex;
		flex-direction: column;
		align-items: center;
	}

	header {
		text-align: center;
		margin-bottom: 2rem;
	}

	header h1 {
		font-size: 2.5rem;
		font-weight: 700;
		margin-bottom: 0.5rem;
		background: linear-gradient(135deg, #ffd700 0%, #ff6b6b 50%, #667eea 100%);
		-webkit-background-clip: text;
		-webkit-text-fill-color: transparent;
		background-clip: text;
	}

	header p {
		color: rgba(255, 255, 255, 0.7);
		font-size: 1.1rem;
	}

	.tabs {
		display: flex;
		gap: 1rem;
		margin-bottom: 2rem;
	}

	.tabs button {
		padding: 0.875rem 2rem;
		background: rgba(255, 255, 255, 0.1);
		border: 1px solid rgba(255, 255, 255, 0.2);
		border-radius: 50px;
		color: rgba(255, 255, 255, 0.8);
		font-size: 1rem;
		font-weight: 500;
		cursor: pointer;
		transition: all 0.3s ease;
	}

	.tabs button:hover {
		background: rgba(255, 255, 255, 0.2);
		transform: translateY(-2px);
	}

	.tabs button.active {
		background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
		border-color: transparent;
		color: white;
		box-shadow: 0 10px 30px rgba(102, 126, 234, 0.4);
	}

	.content {
		width: 100%;
		max-width: 520px;
	}

	footer {
		margin-top: auto;
		padding-top: 3rem;
		text-align: center;
		color: rgba(255, 255, 255, 0.5);
		font-size: 0.85rem;
	}

	footer a {
		color: #667eea;
		text-decoration: none;
	}

	footer a:hover {
		text-decoration: underline;
	}

	@media (max-width: 600px) {
		main {
			padding: 1rem;
		}

		header h1 {
			font-size: 1.75rem;
		}

		.tabs button {
			padding: 0.75rem 1.25rem;
			font-size: 0.9rem;
		}
	}
</style>
