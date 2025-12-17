<script lang="ts">
	import {
		login,
		logout,
		getCurrentSession,
		getTransactionHistory,
		refreshBalance,
		formatVND,
	} from "$lib/services/bank.service";
	import type { BankSession, Transaction } from "$lib/services/bank.service";

	let username = "";
	let password = "";
	let session: BankSession | null = getCurrentSession();
	let transactions: Transaction[] = session ? getTransactionHistory() : [];
	let isLoading = false;
	let error = "";

	async function handleLogin() {
		if (!username.trim() || !password.trim()) {
			error = "Vui lòng nhập đầy đủ thông tin";
			return;
		}

		error = "";
		isLoading = true;

		try {
			session = await login({
				username: username.trim(),
				password: password.trim(),
			});
			transactions = getTransactionHistory();
			username = "";
			password = "";
		} catch (err) {
			error = err instanceof Error ? err.message : "Đăng nhập thất bại";
		} finally {
			isLoading = false;
		}
	}

	function handleLogout() {
		logout();
		session = null;
		transactions = [];
		error = "";
	}

	async function handleRefresh() {
		isLoading = true;
		try {
			session = await refreshBalance();
		} catch (err) {
			error =
				err instanceof Error ? err.message : "Không thể cập nhật số dư";
		} finally {
			isLoading = false;
		}
	}

	function formatDate(date: Date): string {
		return new Intl.DateTimeFormat("vi-VN", {
			day: "2-digit",
			month: "2-digit",
			year: "numeric",
		}).format(date);
	}
</script>

<div class="balance-check">
	{#if !session}
		<!-- Login Form -->
		<h2>Đăng nhập ngân hàng</h2>
		<p class="subtitle">Dữ liệu mô phỏng (Mock Data)</p>

		<div class="login-form">
			<div class="form-group">
				<label for="username">Tên đăng nhập</label>
				<input
					id="username"
					type="text"
					bind:value={username}
					placeholder="Số điện thoại"
					onkeydown={(e) => e.key === "Enter" && handleLogin()}
				/>
			</div>

			<div class="form-group">
				<label for="password">Mật khẩu</label>
				<input
					id="password"
					type="password"
					bind:value={password}
					placeholder="Nhập mật khẩu"
					onkeydown={(e) => e.key === "Enter" && handleLogin()}
				/>
			</div>

			{#if error}
				<div class="error">{error}</div>
			{/if}

			<button
				class="btn-login"
				onclick={handleLogin}
				disabled={isLoading}
			>
				{isLoading ? "Đang đăng nhập..." : "Đăng nhập"}
			</button>

			<div class="demo-hint">
				<p><strong>Tài khoản demo:</strong></p>
				<p>📱 0912345678 / 123456</p>
				<p>📱 0987654321 / password</p>
			</div>
		</div>
	{:else}
		<!-- Balance Display -->
		<div class="session-header">
			<h2>Xin chào, {session.accountName}</h2>
			<button class="btn-logout" onclick={handleLogout}>Đăng xuất</button>
		</div>

		<div class="balance-card">
			<div class="balance-header">
				<span class="label">Số dư khả dụng</span>
				<span class="account-number">STK: {session.accountNumber}</span>
			</div>
			<div class="balance-amount">{formatVND(session.balance)}</div>
			<div class="balance-footer">
				<span class="balance-updated"
					>Cập nhật: {formatDate(session.lastUpdated)}</span
				>
				<button
					class="btn-refresh"
					onclick={handleRefresh}
					disabled={isLoading}
				>
					{isLoading ? "..." : "🔄 Làm mới"}
				</button>
			</div>
		</div>

		{#if transactions.length > 0}
			<div class="transactions">
				<h3>Lịch sử giao dịch</h3>
				{#each transactions as txn}
					<div
						class="transaction-item"
						class:credit={txn.type === "credit"}
					>
						<div class="txn-main">
							<span class="txn-desc">{txn.description}</span>
							<span
								class="txn-amount"
								class:positive={txn.type === "credit"}
							>
								{txn.type === "credit" ? "+" : "-"}{formatVND(
									txn.amount,
								)}
							</span>
						</div>
						<div class="txn-meta">
							<span>{formatDate(txn.date)}</span>
							<span>Số dư: {formatVND(txn.balance)}</span>
						</div>
					</div>
				{/each}
			</div>
		{/if}
	{/if}
</div>

<style>
	.balance-check {
		max-width: 480px;
		margin: 0 auto;
		padding: 2rem;
		background: linear-gradient(135deg, #11998e 0%, #38ef7d 100%);
		border-radius: 20px;
		box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
	}

	h2 {
		text-align: center;
		color: white;
		margin-bottom: 0.25rem;
		font-size: 1.5rem;
	}

	.subtitle {
		text-align: center;
		color: rgba(255, 255, 255, 0.7);
		font-size: 0.85rem;
		margin-bottom: 1.5rem;
	}

	/* Login Form Styles */
	.login-form {
		display: flex;
		flex-direction: column;
		gap: 1rem;
	}

	.form-group {
		display: flex;
		flex-direction: column;
		gap: 0.5rem;
	}

	.form-group label {
		color: rgba(255, 255, 255, 0.9);
		font-size: 0.9rem;
	}

	.form-group input {
		padding: 0.875rem 1rem;
		border: none;
		border-radius: 10px;
		font-size: 1rem;
		background: rgba(255, 255, 255, 0.95);
	}

	.form-group input:focus {
		outline: 2px solid #ffd700;
		outline-offset: 2px;
	}

	.btn-login {
		padding: 1rem 2rem;
		background: linear-gradient(135deg, #ffd700 0%, #ffb700 100%);
		border: none;
		border-radius: 10px;
		font-size: 1rem;
		font-weight: 600;
		color: #1a1a2e;
		cursor: pointer;
		transition:
			transform 0.2s,
			box-shadow 0.2s;
		margin-top: 0.5rem;
	}

	.btn-login:hover:not(:disabled) {
		transform: translateY(-2px);
		box-shadow: 0 5px 20px rgba(0, 0, 0, 0.2);
	}

	.btn-login:disabled {
		opacity: 0.7;
		cursor: not-allowed;
	}

	.error {
		background: rgba(255, 77, 77, 0.9);
		color: white;
		padding: 0.75rem 1rem;
		border-radius: 8px;
		text-align: center;
	}

	.demo-hint {
		margin-top: 1rem;
		padding: 1rem;
		background: rgba(255, 255, 255, 0.15);
		border-radius: 10px;
		color: rgba(255, 255, 255, 0.9);
		font-size: 0.85rem;
	}

	.demo-hint p {
		margin: 0.25rem 0;
	}

	/* Session Header */
	.session-header {
		display: flex;
		justify-content: space-between;
		align-items: center;
		margin-bottom: 1.5rem;
	}

	.session-header h2 {
		margin: 0;
		text-align: left;
		font-size: 1.25rem;
	}

	.btn-logout {
		padding: 0.5rem 1rem;
		background: rgba(255, 255, 255, 0.2);
		border: 1px solid rgba(255, 255, 255, 0.4);
		border-radius: 8px;
		color: white;
		font-size: 0.85rem;
		cursor: pointer;
		transition: background 0.2s;
	}

	.btn-logout:hover {
		background: rgba(255, 255, 255, 0.3);
	}

	/* Balance Card */
	.balance-card {
		background: white;
		border-radius: 16px;
		padding: 1.5rem;
		text-align: center;
	}

	.balance-header {
		display: flex;
		justify-content: space-between;
		align-items: center;
		margin-bottom: 0.5rem;
	}

	.label {
		color: #666;
		font-size: 0.9rem;
	}

	.account-number {
		font-size: 0.85rem;
		color: #888;
	}

	.balance-amount {
		font-size: 2rem;
		font-weight: 700;
		color: #11998e;
		margin: 0.5rem 0;
	}

	.balance-footer {
		display: flex;
		justify-content: space-between;
		align-items: center;
		margin-top: 0.5rem;
	}

	.balance-updated {
		font-size: 0.8rem;
		color: #999;
	}

	.btn-refresh {
		padding: 0.5rem 1rem;
		background: #11998e;
		border: none;
		border-radius: 8px;
		color: white;
		font-size: 0.8rem;
		cursor: pointer;
		transition: opacity 0.2s;
	}

	.btn-refresh:hover:not(:disabled) {
		opacity: 0.9;
	}

	.btn-refresh:disabled {
		opacity: 0.6;
		cursor: not-allowed;
	}

	/* Transactions */
	.transactions {
		margin-top: 1.5rem;
	}

	.transactions h3 {
		color: white;
		font-size: 1rem;
		margin-bottom: 1rem;
	}

	.transaction-item {
		background: white;
		border-radius: 12px;
		padding: 1rem;
		margin-bottom: 0.75rem;
	}

	.txn-main {
		display: flex;
		justify-content: space-between;
		align-items: center;
	}

	.txn-desc {
		color: #333;
		font-size: 0.9rem;
	}

	.txn-amount {
		font-weight: 600;
		color: #e74c3c;
	}

	.txn-amount.positive {
		color: #27ae60;
	}

	.txn-meta {
		display: flex;
		justify-content: space-between;
		margin-top: 0.5rem;
		font-size: 0.8rem;
		color: #888;
	}
</style>
