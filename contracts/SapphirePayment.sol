
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.17;

/// @title PrivPay - Confidential Payment Demo for Oasis Sapphire
/// @notice This contract demonstrates storing encrypted payment payloads on-chain using Sapphire helpers.
/// NOTE: This is demo code. Replace Sapphire.encrypt / Sapphire.sign with actual Sapphire runtime calls or libraries.

contract PrivPay {
    struct Payment {
        address payer;
        address merchant;
        uint256 amount;
        bytes encryptedPayload; // encrypted JSON blob: {orderId, note, payerName, merchantName}
        bytes signature; // merchant signature over receipt
        uint256 timestamp;
    }

    Payment[] public payments;

    event PaymentCreated(uint256 indexed id, address payer, address merchant, uint256 amount);

    /// Create a confidential payment record on-chain
    function createPayment(address merchant, uint256 amount, bytes calldata encryptedPayload, bytes calldata signature) external payable {
        // In a real setting, enforce stablecoin transfer or escrow logic
        Payment memory p = Payment({
            payer: msg.sender,
            merchant: merchant,
            amount: amount,
            encryptedPayload: encryptedPayload,
            signature: signature,
            timestamp: block.timestamp
        });

        payments.push(p);
        emit PaymentCreated(payments.length - 1, msg.sender, merchant, amount);
    }

    function getPayment(uint256 id) external view returns (Payment memory) {
        require(id < payments.length, "invalid id");
        return payments[id];
    }

    function paymentsCount() external view returns (uint256) {
        return payments.length;
    }
}
