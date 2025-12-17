<script lang="ts">
	import {
		getSupportedBanks,
		generateVietQRImage,
		type BankInfo,
	} from "$lib/services/qr.service";

	let banks: BankInfo[] = getSupportedBanks();
	let selectedBank = banks.find((b) => b.code === "mbbank") || banks[0];
	let accountNumber = "";
	let amount = "";
	let purpose = "";

	let qrImageUrl = "";
	let qrContent = "";
	let isGenerating = false;
	let error = "";

	async function handleGenerate() {
		if (!accountNumber.trim()) {
			error = "Vui lòng nhập số tài khoản";
			return;
		}

		error = "";
		isGenerating = true;

		try {
			const result = await generateVietQRImage({
				bankBin: selectedBank.bin,
				bankNumber: String(accountNumber).trim(),
				amount: String(amount || "").trim() || undefined,
				purpose: String(purpose || "").trim() || undefined,
			});

			qrImageUrl = result.imageDataUrl;
			qrContent = result.content;
		} catch (err) {
			error = "Không thể tạo mã QR. Vui lòng thử lại.";
			console.error(err);
		} finally {
			isGenerating = false;
		}
	}

	function handleReset() {
		accountNumber = "";
		amount = "";
		purpose = "";
		qrImageUrl = "";
		qrContent = "";
		error = "";
	}
</script>

<div class="qr-generator">
	<h2>Tạo mã QR Chuyển khoản</h2>

	<div class="form-group">
		<label for="bank">Ngân hàng</label>
		<select id="bank" bind:value={selectedBank}>
			{#each banks as bank}
				<option value={bank}>{bank.shortName} - {bank.name}</option>
			{/each}
		</select>
	</div>

	<div class="form-group">
		<label for="accountNumber">Số tài khoản *</label>
		<input
			id="accountNumber"
			type="text"
			bind:value={accountNumber}
			placeholder="Nhập số tài khoản"
		/>
	</div>

	<div class="form-group">
		<label for="amount">Số tiền (VNĐ)</label>
		<input
			id="amount"
			type="number"
			bind:value={amount}
			placeholder="Nhập số tiền (tùy chọn)"
		/>
	</div>

	<div class="form-group">
		<label for="purpose">Nội dung chuyển khoản</label>
		<input
			id="purpose"
			type="text"
			bind:value={purpose}
			placeholder="Nhập nội dung (tùy chọn)"
			maxlength="50"
		/>
	</div>

	{#if error}
		<div class="error">{error}</div>
	{/if}

	<div class="actions">
		<button
			class="btn-primary"
			onclick={handleGenerate}
			disabled={isGenerating}
		>
			{isGenerating ? "Đang tạo..." : "Tạo mã QR"}
		</button>
		<button class="btn-secondary" onclick={handleReset}>Đặt lại</button>
	</div>

	{#if qrImageUrl}
		<div class="qr-result">
			<img src={qrImageUrl} alt="QR Code" />
			<div class="qr-info">
				<p><strong>Ngân hàng:</strong> {selectedBank.shortName}</p>
				<p><strong>STK:</strong> {accountNumber}</p>
				{#if amount}
					<p>
						<strong>Số tiền:</strong>
						{parseInt(amount).toLocaleString("vi-VN")} VNĐ
					</p>
				{/if}
				{#if purpose}
					<p><strong>Nội dung:</strong> {purpose}</p>
				{/if}
			</div>
			<details>
				<summary>Xem nội dung QR</summary>
				<code class="qr-content">{qrContent}</code>
			</details>
		</div>
	{/if}
</div>

<style>
	.qr-generator {
		max-width: 480px;
		margin: 0 auto;
		padding: 2rem;
		background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
		border-radius: 20px;
		box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
	}

	h2 {
		text-align: center;
		color: white;
		margin-bottom: 1.5rem;
		font-size: 1.5rem;
	}

	.form-group {
		margin-bottom: 1rem;
	}

	label {
		display: block;
		color: rgba(255, 255, 255, 0.9);
		margin-bottom: 0.5rem;
		font-size: 0.9rem;
	}

	input,
	select {
		width: 100%;
		padding: 0.75rem 1rem;
		border: none;
		border-radius: 10px;
		background: rgba(255, 255, 255, 0.95);
		font-size: 1rem;
		box-sizing: border-box;
	}

	input:focus,
	select:focus {
		outline: 2px solid #ffd700;
		outline-offset: 2px;
	}

	.actions {
		display: flex;
		gap: 1rem;
		margin-top: 1.5rem;
	}

	button {
		flex: 1;
		padding: 0.875rem 1.5rem;
		border: none;
		border-radius: 10px;
		font-size: 1rem;
		font-weight: 600;
		cursor: pointer;
		transition:
			transform 0.2s,
			box-shadow 0.2s;
	}

	button:hover:not(:disabled) {
		transform: translateY(-2px);
		box-shadow: 0 5px 20px rgba(0, 0, 0, 0.2);
	}

	button:disabled {
		opacity: 0.7;
		cursor: not-allowed;
	}

	.btn-primary {
		background: linear-gradient(135deg, #ffd700 0%, #ffb700 100%);
		color: #1a1a2e;
	}

	.btn-secondary {
		background: rgba(255, 255, 255, 0.2);
		color: white;
		border: 1px solid rgba(255, 255, 255, 0.4);
	}

	.error {
		background: rgba(255, 77, 77, 0.9);
		color: white;
		padding: 0.75rem 1rem;
		border-radius: 8px;
		margin-top: 1rem;
		text-align: center;
	}

	.qr-result {
		margin-top: 2rem;
		text-align: center;
		background: white;
		padding: 1.5rem;
		border-radius: 16px;
	}

	.qr-result img {
		max-width: 250px;
		border-radius: 8px;
	}

	.qr-info {
		margin-top: 1rem;
		text-align: left;
		color: #333;
	}

	.qr-info p {
		margin: 0.5rem 0;
		font-size: 0.9rem;
	}

	details {
		margin-top: 1rem;
		text-align: left;
	}

	summary {
		cursor: pointer;
		color: #667eea;
		font-size: 0.85rem;
	}

	.qr-content {
		display: block;
		margin-top: 0.5rem;
		padding: 0.75rem;
		background: #f5f5f5;
		border-radius: 8px;
		font-size: 0.75rem;
		word-break: break-all;
		color: #333;
	}
</style>
