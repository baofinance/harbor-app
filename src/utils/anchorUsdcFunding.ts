type FundingContext = {
  marketChainId: number;
  walletChainId: number;
  tokenAddress?: string | null;
  balance: {
    data: unknown;
    isSuccess: boolean;
    isFetching: boolean;
    isPlaceholderData: boolean;
    isPaused: boolean;
  };
};

export function canFundEthereumUsdc({
  marketChainId,
  walletChainId,
  tokenAddress,
  balance,
}: FundingContext): boolean {
  return (
    marketChainId === 1 &&
    walletChainId === marketChainId &&
    tokenAddress?.toLowerCase() === "0xa0b86991c6218b36c1d19d4a2e9eb0ce3606eb48" &&
    balance.isSuccess &&
    !balance.isFetching &&
    !balance.isPaused &&
    !balance.isPlaceholderData &&
    balance.data === 0n
  );
}
