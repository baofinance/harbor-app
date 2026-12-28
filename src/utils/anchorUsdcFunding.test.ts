import { describe, expect, it } from "vitest";
import { canFundEthereumUsdc } from "./anchorUsdcFunding";

const context = {
  marketChainId: 1,
  walletChainId: 1,
  tokenAddress: "0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48",
  balance: {
    isSuccess: true,
    isFetching: false,
    isPaused: false,
    isPlaceholderData: false,
    data: 0n,
  },
};

describe("Ethereum USDC deposit funding", () => {
  it("accepts a confirmed zero for the selected contract", () => {
    expect(canFundEthereumUsdc(context)).toBe(true);
  });

  it.each([
    { walletChainId: 8453 },
    { marketChainId: 8453, walletChainId: 8453 },
    { tokenAddress: undefined },
    { tokenAddress: "0x1111111111111111111111111111111111111111" },
  ])("excludes a different network or token (%o)", (change) => {
    expect(canFundEthereumUsdc({ ...context, ...change })).toBe(false);
  });

  it.each([
    { data: 1n },
    { data: undefined },
    { data: null },
    { isSuccess: false },
    { isFetching: true },
    { isPaused: true },
    { isPlaceholderData: true },
  ])("requires a completed zero balance read (%o)", (change) => {
    expect(
      canFundEthereumUsdc({
        ...context,
        balance: { ...context.balance, ...change },
      }),
    ).toBe(false);
  });
});
