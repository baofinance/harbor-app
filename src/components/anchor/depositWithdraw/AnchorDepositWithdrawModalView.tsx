"use client";

import React from "react";
import { flushSync } from "react-dom";
import { canFundEthereumUsdc } from "@/utils/anchorUsdcFunding";
import { parseEther, formatEther, parseUnits, formatUnits } from "viem";
import {
  formatTokenAmount18,
  formatBalance,
} from "@/utils/formatters";
import { amountToUSD } from "@/utils/tokenPriceToUSD";
import type {
  AnchorDepositWithdrawTab,
} from "./types";
import Image from "next/image";
import SimpleTooltip from "@/components/SimpleTooltip";
import {
  Banknote,
  AlertOctagon,
  AlertTriangle,
  ChevronDown,
  ChevronUp,
  Info,
  RefreshCw,
} from "lucide-react";
import {
  TransactionProgressModal,
} from "@/components/TransactionProgressModal";
import { TokenSelectorDropdown } from "@/components/TokenSelectorDropdown";
import TokenIconClient from "@/components/TokenIconClient";
import { TokenAmountSection } from "@/components/TokenAmountSection";
import { DepositModalShell } from "@/components/DepositModalShell";
import { DepositModalTabHeader } from "@/components/DepositModalTabHeader";
import { DepositModalFlowOverview } from "@/components/DepositModalFlowOverview";
import { DepositModalTitle } from "@/components/DepositModalTitle";
import { InfoCallout } from "@/components/InfoCallout";
import { ErrorBanner, ReservedErrorSlot } from "@/components/anchor/ErrorBanner";
import { DepositPermitToggle } from "@/components/deposit/DepositPermitToggle";
import { DepositModalLayout } from "@/components/deposit/DepositModalLayout";
import { AnchorBuyTransactionOverview } from "@/components/anchor/AnchorBuyTransactionOverview";
import { AnchorMarketHealthStrip } from "@/components/anchor/AnchorMarketHealthStrip";
import { DepositTransactionOverview } from "@/components/deposit/DepositTransactionOverview";
import { DepositAmountCard } from "@/components/deposit/DepositAmountCard";
import { DepositBalanceStrip } from "@/components/deposit/DepositBalanceStrip";
import { DepositReceivePreview } from "@/components/deposit/DepositReceivePreview";
import { DepositActionFooter } from "@/components/deposit/DepositActionFooter";
import {
  DEPOSIT_AMOUNT_CARD_CLASS,
  DEPOSIT_AMOUNT_MAX_BUTTON_CLASS,
  ANCHOR_MODAL_CARD_STACK,
  ANCHOR_MODAL_FOOTER_WRAPPER,
  ANCHOR_MODAL_SCROLL_CLASS,
  ANCHOR_MODAL_SECTION_GAP,
  DEPOSIT_EMBEDDED_CONTENT_CLASS,
  DEPOSIT_MODE_TOGGLE_ROW_CLASS,
  DEPOSIT_SECTION_LABEL_CLASS,
  DEPOSIT_SEGMENT_STACK_CLASS,
  DEPOSIT_SEGMENT_TRACK_CLASS,
  depositAmountInputClass,
} from "@/components/deposit/depositFlowStyles";
import { DepositStabilityPoolCard } from "@/components/deposit/DepositStabilityPoolCard";
import { TokenLogo } from "@/components/shared";
import { buildDepositTokenDropdownGroups } from "@/utils/depositTokenDropdownOptions";
import { useAnchorDepositWithdrawModal } from "./useAnchorDepositWithdrawModal";
import { AnchorRedeemPositionList } from "./AnchorRedeemPositionList";
import { AnchorRedeemPositionStep } from "./AnchorRedeemPositionStep";
import { AnchorRedeemRouteStep } from "./AnchorRedeemRouteStep";
import { AnchorRedeemSelectedPositionSummary } from "./AnchorRedeemSelectedPositionSummary";
import { AnchorFlowReviewStep } from "./AnchorFlowReviewStep";

export type AnchorDepositWithdrawViewModel = ReturnType<
  typeof useAnchorDepositWithdrawModal
>;

type TabType = AnchorDepositWithdrawTab;

export function AnchorDepositWithdrawModalView(
  props: AnchorDepositWithdrawViewModel,
) {
  const {
    isActive,
    address,
    isConnected,
    connector,
    chainId,
    switchChain,
    isSwitchingChain,
    walletChainId,
    setWalletChainId,
    effectiveChainId,
    depositMode,
    isCollateralOnlyChain,
    nativeTokenLabel,
    isMegaEth,
    marketChainId,
    depositsBlocked,
    marketArchived,
    isCorrectNetwork,
    shouldShowNetworkSwitch,
    handleTxError,
    handleSwitchNetwork,
    ensureCorrectNetwork,
    getInitialTab,
    activeTab,
    setActiveTab,
    poolDeposits,
    haBalances,
    marksError,
    defaultProgressConfig,
    amount,
    setAmount,
    step,
    setStep,
    error,
    setError,
    txHash,
    setTxHash,
    txHashes,
    setTxHashes,
    progressConfig,
    setProgressConfig,
    progress,
    lastNonErrorStepRef,
    slippageTolerance,
    setSlippageTolerance,
    showSlippageInput,
    setShowSlippageInput,
    slippageInputValue,
    setSlippageInputValue,
    debouncedAmount,
    setDebouncedAmount,
    mintOnly,
    setMintOnly,
    showNotifications,
    setShowNotifications,
    withdrawOverviewExpanded,
    setWithdrawOverviewExpanded,
    depositInStabilityPool,
    setDepositInStabilityPool,
    stabilityPoolType,
    setStabilityPoolType,
    withdrawOnly,
    setWithdrawOnly,
    sellRedeemSource,
    setSellRedeemSource,
    withdrawFromCollateralPool,
    setWithdrawFromCollateralPool,
    withdrawFromSailPool,
    setWithdrawFromSailPool,
    withdrawalMethods,
    setWithdrawalMethods,
    earlyWithdraw1PctEnabled,
    setEarlyWithdraw1PctEnabled,
    transactionSteps,
    setTransactionSteps,
    selectedPositions,
    setSelectedPositions,
    hasInitializedWithdraw,
    withdrawPoolUserSelectedMarketRef,
    positionAmounts,
    setPositionAmounts,
    withdrawPoolCollateralTab,
    setWithdrawPoolCollateralTab,
    withdrawPoolTypeTab,
    setWithdrawPoolTypeTab,
    withdrawPoolTabUserSelectedRef,
    withdrawPoolTypeTabUserSelectedRef,
    selectedDepositAsset,
    setSelectedDepositAsset,
    isPermitCapable,
    disableReason,
    handlePermitOrApproval,
    permitEnabled,
    setPermitEnabled,
    selectedStabilityPool,
    setSelectedStabilityPool,
    selectedMarketId,
    setSelectedMarketId,
    selectedRewardToken,
    setSelectedRewardToken,
    flowPage,
    setFlowPage,
    configureSellFromWalletTab,
    progressSteps,
    currentProgressIndex,
    handleProgressClose,
    showProgressModal,
    handleProgressRetry,
    selectedRedeemAsset,
    setSelectedRedeemAsset,
    selectedRedeemMarketId,
    setSelectedRedeemMarketId,
    redeemMarketSelectionMode,
    setRedeemMarketSelectionMode,
    publicClient,
    marketsForToken,
    groupedPoolPositions,
    redeemPositions,
    selectedRedeemPositionKey,
    selectedRedeemPosition,
    selectedRedeemPositionDisplay,
    selectedRedeemWithdrawalTiming,
    needsRedeemRouteStep,
    isRedeemRouteFlowPage,
    isRedeemConfirmFlowPage,
    isRedeemReviewFlowPage,
    isMintReviewFlowPage,
    mintReviewModel,
    redeemReviewModel,
    mintReviewPrimaryAction,
    handleSelectRedeemPosition,
    handleBackToRedeemPositions,
    enableRedeemEarlyWithdraw,
    disableRedeemEarlyWithdraw,
    handleRedeemPositionAmountChange,
    handleRedeemPositionMax,
    redeemStepActionKind,
    redeemStepShowAmount,
    redeemStepAmountValue,
    selectedMarketHasPoolDeposit,
    marketIdWithAnyPoolDeposit,
    groupBalanceContracts,
    groupBalanceIndexMap,
    groupOnchainBalances,
    marketIdWithAnyOnchainPoolDeposit,
    selectedMarketHasOnchainPoolDeposit,
    selectedMarket,
    minterAddress,
    collateralAddress,
    peggedTokenAddress,
    leveragedTokenAddress,
    collateralSymbol,
    peggedTokenSymbol,
    acceptedDepositAssets,
    anyTokenDeposit,
    pegTargetPrices,
    btcPrice,
    ethPrice,
    eurPrice,
    fxSAVEPrice,
    wstETHPrice,
    stETHPrice,
    marketForDepositAsset,
    activeMarketForFees,
    activeMinterAddress,
    activeCollateralSymbol,
    activeWrappedCollateralSymbol,
    allDepositAssetsWithMarkets,
    allDepositAssets,
    depositAssetsForDropdown,
    depositAssetChoiceCount,
    useDepositCollateralSegment,
    depositAssetSegmentOptions,
    marketFeeContracts,
    marketFeeData,
    marketFeesMap,
    feeRange,
    redeemMarketFeeContracts,
    redeemMarketFeeData,
    redeemMarketFeesMap,
    sellFeeRange,
    allStabilityPools,
    isValidMinterAddress,
    stabilityPoolAddress,
    isDirectPeggedDeposit,
    genesisPeggedTokenAddress,
    getSelectedAssetAddress,
    isSelectedAssetNativeETH,
    nativeBalanceData,
    useAnvilForBalance,
    selectedAssetAddress,
    anvilSelectedAssetResult,
    wagmiSelectedAssetResult,
    wagmiSelectedAssetBalanceEnabled,
    selectedAssetBalanceData,
    selectedAssetBalanceError,
    selectedAssetBalanceLoading,
    collateralBalanceData,
    peggedTokenAddressForBalance,
    anvilBalanceResult,
    wagmiBalanceResult,
    directPeggedBalanceData,
    directPeggedBalanceError,
    directPeggedBalanceLoading,
    useAnvilForPeggedBalance,
    anvilPeggedBalanceResult,
    wagmiPeggedBalanceResult,
    peggedBalanceData,
    collateralPoolAddress,
    sailPoolAddress,
    collateralPoolTotalSupply,
    collateralPoolMinTotalSupply,
    sailPoolTotalSupply,
    sailPoolMinTotalSupply,
    anvilCollateralPoolResult,
    wagmiCollateralPoolResult,
    collateralPoolBalanceData,
    anvilSailPoolResult,
    wagmiSailPoolResult,
    sailPoolBalanceData,
    anvilCollateralPoolFeeResult,
    wagmiCollateralPoolFeeResult,
    collateralPoolEarlyFee,
    anvilSailPoolFeeResult,
    wagmiSailPoolFeeResult,
    sailPoolEarlyFee,
    anvilCollateralWindowResult,
    wagmiCollateralWindowResult,
    collateralPoolWindow,
    anvilSailWindowResult,
    wagmiSailWindowResult,
    sailPoolWindow,
    anvilCollateralRequestResult,
    wagmiCollateralRequestResult,
    collateralPoolRequest,
    anvilSailRequestResult,
    wagmiSailRequestResult,
    sailPoolRequest,
    formatDuration,
    getFeeFreeDisplay,
    getRequestStatusText,
    formatTime,
    getWindowBannerInfo,
    collateralPoolFeePercent,
    sailPoolFeePercent,
    isWindowOpen,
    earlyWithdrawalFees,
    showEarlyWithdrawalFees,
    selectedPoolEarlyWithdrawFee,
    currentDepositData,
    minterAddressForPrice,
    pegTargetForPrice,
    pegTargetUsdWei,
    isValidMinterAddressForPrice,
    peggedTokenPrice,
    poolContracts,
    allPoolData,
    isPoolDataLoading,
    poolsWithData,
    rewardTokenUsdPriceMap,
    rewardDataMeta,
    rewardDataReads,
    isRewardDataLoading,
    poolAprFallbackByAddress,
    poolsWithAprFallback,
    rewardTokenAddresses,
    rewardTokenSymbols,
    rewardTokenSymbolMap,
    poolsWithSymbols,
    rewardTokenOptions,
    skipRewardStep,
    filteredPools,
    isValidStabilityPoolAddress,
    wrappedForAdvancedApr,
    advAprWrappedOk,
    advancedStabilityPoolAprReadsEnabled,
    advancedStabilityPoolAprReads,
    formatAPR,
    stabilityPoolAPR,
    allowanceData,
    refetchAllowance,
    useAnvilForPeggedAllowance,
    anvilPeggedTokenAllowanceData,
    refetchAnvilPeggedTokenAllowance,
    wagmiPeggedTokenAllowanceData,
    refetchWagmiPeggedTokenAllowance,
    peggedTokenAllowanceData,
    refetchPeggedTokenAllowance,
    shouldUseAnvilHook,
    depositAmountInWrappedCollateral,
    wstETHAddressForConversion,
    ethOrStethAmount,
    wstETHAmountFromContract,
    accurateDepositAmountInWrappedCollateral,
    anvilExpectedMintOutput,
    regularExpectedMintOutput,
    rawExpectedMintOutput,
    swappedAmountForDryRun,
    swapDryRunOutput,
    selectedRedeemMarket,
    redeemCollateralSymbol,
    redeemMinterAddress,
    isValidRedeemMinterAddress,
    redeemAllowancePeggedTokenAddress,
    redeemAllowanceMinterAddress,
    peggedTokenMinterAllowanceData,
    refetchPeggedTokenMinterAllowance,
    redeemInputAmount,
    redeemDryRunAddress,
    redeemDryRunEnabled,
    anvilRedeemDryRunData,
    anvilRedeemDryRunError,
    regularRedeemDryRunData,
    regularRedeemDryRunError,
    redeemDryRunData,
    redeemDryRunError,
    redeemDryRunLoading,
    redeemDryRun,
    redeemPreview,
    redeemMarketPreviewContracts,
    redeemMarketPreviewIndexMap,
    redeemMarketPreviewReads,
    redeemMarketPreviews,
    recommendedRedeemMarketId,
    redeemRouteOptions,
    isCrossMarketRedeem,
    showWithdrawRedemptionCapNotice,
    showWithdrawCrossMarketNotice,
    withdrawNotificationCount,
    depositNotificationCount,
    anchorModalNotificationCount,
    anchorModalNotificationSeverities,
    anchorModalNotificationsBody,
    depositFlowParts,
    simpleDepositFlowParts,
    simpleWithdrawFlowParts,
    simpleSellFlowParts,
    poolSellAmountWei,
    hasPoolSellAmount,
    withdrawOverviewSteps,
    enableRedeemView,
    expectedRedeemOutput,
    redeemFeePercentage,
    feeMinterAddress,
    isValidFeeMinterAddress,
    parsedAmount,
    dryRunEnabled,
    amountForFeeDryRun,
    anvilDryRunData,
    anvilDryRunError,
    regularDryRunData,
    regularDryRunError,
    dryRunData,
    dryRunError,
    expectedMintOutput,
    stabilityPoolMarket,
    stabilityPoolMinterAddress,
    isValidStabilityPoolMinter,
    collateralRatioData,
    minterConfigData,
    minCollateralRatio,
    formatCollateralRatio,
    feePercentage,
    mintValidation,
    depositLimitWarning,
    setDepositLimitWarning,
    tempMaxWarning,
    setTempMaxWarning,
    tempWarningTimerRef,
    lastAdjustedAmountRef,
    resetSimpleDepositFlowKeepToken,
    handleBuyFlowModeChange,
    handleWithdrawFlowModeChange,
    handleRedeemFlowModeChange,
    handleTopTabChange,
    leaveRewardTokenStepToAmount,
    goToFlowPage,
    handleDepositFlowStepClick,
    handleWithdrawFlowStepClick,
    handleDepositFlowBack,
    handleWithdrawFlowBack,
    clearWithdrawPoolSelectionAndInputs,
    selectWithdrawPoolRow,
    calculateMaxSwapAmount,
    originalWriteContractAsync,
    originalSendTransactionAsync,
    writeContractAsync,
    sendTransactionAsync,
    collateralBalance,
    peggedTokenAddressLower,
    subgraphHaBalance,
    peggedBalanceFromSubgraph,
    peggedBalanceContract,
    peggedBalance,
    canSellFromWallet,
    directPeggedBalance,
    selectedAssetBalance,
    selectedAssetSymbol,
    collateralPoolBalanceContract,
    sailPoolBalanceContract,
    collateralPoolAddressLower,
    sailPoolAddressLower,
    subgraphCollateralDeposit,
    subgraphSailDeposit,
    collateralPoolBalance,
    sailPoolBalance,
    withdrawPoolRowsForActiveRail,
    activeWithdrawPoolRow,
    collateralPoolImmediateCap,
    sailPoolImmediateCap,
    totalStabilityPoolBalance,
    allowance,
    peggedTokenAllowance,
    isUSDC,
    isFxUSD,
    isNativeETH,
    isStETH,
    isFxSAVE,
    isWstETH,
    depositAssetMarket,
    depositAssetCollateralSymbol,
    depositAssetWrappedCollateralSymbol,
    isWstETHMarket,
    isFxUSDMarket,
    isWrappedCollateral,
    zapAddress,
    useZapV1,
    ethZapAbi,
    zapSpAllowlistPending,
    useZap,
    useETHZap,
    useUSDCZap,
    showDepositPermitToggle,
    showRedeemPermitToggle,
    showPermitToggle,
    priceOracleAddress,
    fxSAVERate,
    amountBigInt,
    needsApproval,
    needsPeggedTokenApproval,
    currentDeposit,
    getAvailableBalance,
    peggedTokenPriceUsdWei,
    withdrawRedeemPriceInputs,
    currentDepositUSD,
    currentLedgerMarksPerDay,
    expectedDepositUSD,
    directPeggedDepositUSD,
    newTotalDepositUSD,
    newLedgerMarksPerDay,
    hasInitializedOnOpen,
    handleClose,
    handleCancel,
    handleBackToWithdrawInput,
    handleTabChange,
    handleMaxClick,
    handleAmountChange,
    handlePositionAmountChange,
    positionExceedsBalance,
    validateAmount,
    handleMint,
    handleDeposit,
    handleWithdrawMethodSelection,
    handleWithdrawExecution,
    handleRedeem,
    handleAction,
    handleContinueStep1,
    step1PrimaryAction,
    handleContinueDepositPage,
    hasValidWithdrawSelection,
    handleContinueToSell,
    handleContinueToRedeemRoute,
    handleContinueToRedeemReview,
    handleSellRedeemSourceChange,
    handleSellMarketSelectChange,
    depositPagePrimaryAction,
    withdrawPage1PrimaryAction,
    withdrawPrimaryAction,
    depositTokenPriceUSD,
    showDepositBuyOverview,
    depositBuyOverview,
    marketHealth,
    buyFeeFooter,
    withdrawFeeFooter,
    withdrawTransactionOverview,
    getButtonText,
    isButtonDisabled,
    isProcessing,
    balance,
    balanceSymbol,
    expectedOutput,
    outputSymbol,
    hasRequestWithdrawals,
    isOpen,
    onClose,
    embedded,
    marketId,
    market,
    initialTab,
    onSuccess,
    simpleMode,
    bestPoolType,
    allMarkets,
    initialDepositAsset,
    positionsMap,
    shouldRender  } = props;

  return (
    <>
      {/* Progress Modal for transaction feedback — portaled center-screen */}
      {showProgressModal && (
        <TransactionProgressModal
          isOpen={showProgressModal}
          onClose={handleProgressClose}
          title={progressConfig.title || "Processing Transaction"}
          steps={progressSteps}
          currentStepIndex={currentProgressIndex}
          progressVariant="horizontal"
          canCancel={false}
          errorMessage={
            error || undefined
          }
          onRetry={
            shouldShowNetworkSwitch || (error?.toLowerCase().includes("switch") || error?.toLowerCase().includes("mainnet"))
              ? handleSwitchNetwork
              : handleProgressRetry
          }
          retryButtonLabel={
            shouldShowNetworkSwitch || (error?.toLowerCase().includes("switch") || error?.toLowerCase().includes("mainnet"))
              ? "Switch Network"
              : "Try Again"
          }
        />
      )}

      {/* Keep embedded panel mounted during progress so layout does not jump. */}
      {(isOpen || embedded) && (!showProgressModal || embedded) && (
        <DepositModalShell
          variant={embedded ? "inline" : "modal"}
          isOpen={isOpen || embedded}
          onClose={handleClose}
          title={
            <DepositModalTitle
              protocolName="Anchor"
              tokenSymbol={
                (selectedMarket || market)?.peggedToken?.symbol ||
                peggedTokenSymbol
              }
              tokenIcon={
                (selectedMarket || market)?.peggedToken?.icon as
                  | string
                  | undefined
              }
              actionLabel={
                activeTab === "deposit"
                  ? "Mint"
                  : activeTab === "withdraw"
                    ? "Withdraw"
                    : "Redeem"
              }
            />
          }
          notifications={{
            expanded: showNotifications,
            onToggle: () => setShowNotifications((prev) => !prev),
            count: anchorModalNotificationCount,
            badgeSeverities: anchorModalNotificationSeverities,
            children: anchorModalNotificationsBody,
          }}
          tabs={
            <DepositModalTabHeader
              tabs={[
                { value: "mint", label: "Mint", subtitle: "(and deposit)" },
                { value: "redeem", label: "Redeem", subtitle: "(and withdraw)" },
              ]}
              activeTab={activeTab === "deposit" ? "mint" : "redeem"}
              onTabChange={(v) => handleTopTabChange(v as "mint" | "redeem")}
              disabled={isProcessing}
              tabDisabled={{
                mint: depositsBlocked,
              }}
            />
          }
          closeDisabled={isProcessing}
          closeTitle={isProcessing ? "Close modal (will cancel transaction)" : "Close"}
          panelClassName={
            embedded
              ? "flex h-full min-h-0 flex-col overflow-hidden"
              : undefined
          }
          contentClassName={
            embedded ? DEPOSIT_EMBEDDED_CONTENT_CLASS : undefined
          }
        >
            {simpleMode ? (
              <DepositModalLayout
                flowOverview={
                  activeTab === "deposit" ? (
                    <DepositModalFlowOverview
                      parts={simpleDepositFlowParts}
                      activeIndex={flowPage - 1}
                      onStepClick={handleDepositFlowStepClick}
                      onBack={handleDepositFlowBack}
                    />
                  ) : (
                    <DepositModalFlowOverview
                      parts={
                        activeTab === "sell"
                          ? simpleSellFlowParts
                          : simpleWithdrawFlowParts
                      }
                      activeIndex={flowPage - 1}
                      onStepClick={handleWithdrawFlowStepClick}
                      onBack={handleWithdrawFlowBack}
                    />
                  )
                }
                scroll={
                  <>
                    <div
                      className={
                        activeTab === "deposit" && flowPage === 1
                          ? undefined
                          : "hidden"
                      }
                      aria-hidden={activeTab !== "deposit" || flowPage !== 1}
                    >
                    {!isDirectPeggedDeposit || useDepositCollateralSegment ? (
                      <div className="mb-3 space-y-2">
                    {!isDirectPeggedDeposit ? (
                      <div className="space-y-1">
                        <p className={DEPOSIT_SECTION_LABEL_CLASS}>Mode</p>
                        <div className={DEPOSIT_MODE_TOGGLE_ROW_CLASS}>
                          <div className="flex min-w-0 items-center gap-1.5">
                            <p className="text-xs font-semibold text-[#1E4775]">
                              {mintOnly ? "Mint only" : "Mint + deposit"}
                            </p>
                            <SimpleTooltip
                              label={
                                mintOnly
                                  ? "Mint to your wallet without depositing to a stability pool."
                                  : "Mint and deposit to a stability pool for yield."
                              }
                              side="top"
                              maxWidth={240}
                            >
                              <span className="inline-flex h-4 w-4 cursor-help items-center justify-center text-[#1E4775]/50 hover:text-[#1E4775]">
                                <Info className="h-3.5 w-3.5" aria-hidden />
                                <span className="sr-only">More info</span>
                              </span>
                            </SimpleTooltip>
                          </div>
                          <button
                            type="button"
                            onClick={() =>
                              handleBuyFlowModeChange(
                                mintOnly ? "deposit" : "mintOnly",
                              )
                            }
                            disabled={isProcessing}
                            className={`relative inline-flex h-5 w-9 shrink-0 items-center rounded-full transition-colors disabled:opacity-50 ${
                              mintOnly ? "bg-[#1E4775]" : "bg-[#1E4775]/25"
                            }`}
                            aria-pressed={mintOnly}
                            aria-label="Toggle mint only"
                          >
                            <span
                              className={`inline-block h-4 w-4 transform rounded-full bg-white shadow-sm transition-transform ${
                                mintOnly ? "translate-x-4" : "translate-x-1"
                              }`}
                            />
                          </button>
                        </div>
                      </div>
                    ) : null}

                    {useDepositCollateralSegment ? (
                      <div className="space-y-1">
                        <p className={DEPOSIT_SECTION_LABEL_CLASS}>Pay with</p>
                        <div
                          className={DEPOSIT_SEGMENT_TRACK_CLASS}
                          role="tablist"
                          aria-label="Pay with"
                        >
                        {depositAssetSegmentOptions.map((symbol) => {
                          const active =
                            selectedDepositAsset?.toUpperCase() ===
                            symbol.toUpperCase();
                          return (
                            <button
                              key={symbol}
                              type="button"
                              role="tab"
                              aria-selected={active}
                              disabled={isProcessing}
                              onClick={() => {
                                if (active) return;
                                setSelectedDepositAsset(symbol);
                                anyTokenDeposit.setSelectedAsset(symbol);
                                resetSimpleDepositFlowKeepToken();
                              }}
                              className={`flex flex-1 items-center justify-center gap-1.5 rounded-md py-1 text-xs font-semibold transition disabled:opacity-50 ${
                                active
                                  ? "bg-white/90 backdrop-blur-sm text-[#1E4775] shadow-sm"
                                  : "bg-transparent text-[#94a3b8] hover:text-[#64748b]"
                              }`}
                            >
                              <TokenLogo symbol={symbol} size={16} />
                              {symbol}
                            </button>
                          );
                        })}
                        </div>
                      </div>
                    ) : null}
                      </div>
                    ) : null}

                    <DepositAmountCard
                      showTokenSelector={!useDepositCollateralSegment}
                      amountSectionLabel="Amount"
                      tokenSelector={{
                        value: selectedDepositAsset ?? "",
                        onChange: (newAsset) => {
                          setSelectedDepositAsset(newAsset);
                          anyTokenDeposit.setSelectedAsset(newAsset);
                          resetSimpleDepositFlowKeepToken();
                        },
                        options: buildDepositTokenDropdownGroups({
                          supportedAssets: depositAssetsForDropdown.filter(
                            (asset) => !asset.isUserToken,
                          ),
                          swapAssets: depositAssetsForDropdown.filter(
                            (asset) => asset.isUserToken,
                          ),
                          collateralOnly: isCollateralOnlyChain,
                          isMegaEth,
                          nativeTokenLabel,
                        }),
                        placeholder: "Select token",
                        disabled: isProcessing,
                      }}
                      betweenTokenAndAmount={
                        <>
                        {isConnected && !isProcessing && isUSDC && wagmiSelectedAssetBalanceEnabled &&
                          canFundEthereumUsdc({
                            marketChainId,
                            walletChainId: effectiveChainId,
                            tokenAddress: selectedAssetAddress,
                            balance: wagmiSelectedAssetResult,
                          }) && (
                            <details className="mt-2 text-xs text-[#1E4775]">
                              <summary className="cursor-pointer">Get USDC on Ethereum via Bitpont</summary>
                              <p className="my-2">
                                Bitpont may earn fees. Verify the receiving wallet and costs, then
                                return here to deposit separately.
                              </p>
                              <a className="block py-1 underline" target="_blank" rel="noopener noreferrer"
                                href="https://www.bitpont.com/swap/ethereum/eth/usdc/#swap-workspace">
                                Swap ETH on Ethereum
                              </a>
                              <a className="block py-1 underline" target="_blank" rel="noopener noreferrer"
                                href="https://www.bitpont.com/bridge/polygon/usdc/ethereum/usdc/#bridgeTicket">
                                Bridge USDC from Polygon
                              </a>
                              <a className="block py-1 underline" target="_blank" rel="noopener noreferrer"
                                href="https://www.bitpont.com/bridge/base/usdc/ethereum/usdc/#bridgeTicket">
                                Bridge Base USDC
                              </a>
                              <a className="block py-1 underline" target="_blank" rel="noopener noreferrer"
                                href="https://www.bitpont.com/bridge/arbitrum/usdc/ethereum/usdc/#bridgeTicket">
                                Bridge Arbitrum USDC
                              </a>
                              <a className="block py-1 underline" target="_blank" rel="noopener noreferrer"
                                href="https://www.bitpont.com/bridge/solana/usdc/ethereum/usdc/#bridgeTicket">
                                Bridge Solana USDC
                              </a>
                              <a className="block py-1 underline" target="_blank" rel="noopener noreferrer"
                                href="https://www.bitpont.com/bridge/evm-56/usdc/ethereum/usdc/#bridgeTicket">
                                Bridge Binance-Peg USDC on BNB Smart Chain
                              </a>
                            </details>
                          )}
                        {!isCollateralOnlyChain && anyTokenDeposit.needsSwap && selectedDepositAsset && amount && parseFloat(amount) > 0 && (() => {
                          const isSwappingToUSDC = anyTokenDeposit.swapTargetToken !== "ETH";
                          const targetToken = isSwappingToUSDC ? "USDC" : nativeTokenLabel;
                          const targetDecimals = isSwappingToUSDC ? 2 : 6;
                          
                          // ParaSwap returns toAmount in smallest units, need to convert to decimal
                          const toAmountDecimals = isSwappingToUSDC ? 6 : 18; // USDC=6, ETH=18
                          const toAmountFormatted = anyTokenDeposit.swapQuote 
                            ? (parseFloat(anyTokenDeposit.swapQuote.toAmount) / (10 ** toAmountDecimals)).toFixed(targetDecimals)
                            : "0";
                          
                          return (
                            <div className="mt-2 text-xs text-[#1E4775]/50 italic">
                              {anyTokenDeposit.isLoadingSwapQuote ? (
                                <>{parseFloat(amount).toFixed(6)} {selectedDepositAsset} → Calculating swap... → {activeWrappedCollateralSymbol}</>
                              ) : anyTokenDeposit.swapQuote ? (
                                <>{parseFloat(amount).toFixed(6)} {selectedDepositAsset} → {toAmountFormatted} {targetToken} → {activeWrappedCollateralSymbol}</>
                              ) : null}
                            </div>
                          );
                        })()}
                        {isDirectPeggedDeposit && (
                          <p className="mt-2 text-xs text-[#1E4775]/60 flex items-center gap-1">
                            <span>ℹ️</span>
                            <span>Depositing {marketForDepositAsset?.peggedToken?.symbol || "ha"} directly to stability pool. No minting required.</span>
                          </p>
                        )}
                        </>
                      }
                      amount={{
                        value: amount,
                        setValue: (v) => { setAmount(v); anyTokenDeposit.setAmount(v); },
                        balance: (simpleMode && selectedAssetBalance != null) ? selectedAssetBalance : (selectedAssetBalance ?? collateralBalance ?? 0n),
                        decimals: isUSDC ? 6 : 18,
                        label: "Enter Amount",
                        disabled: isProcessing,
                        error,
                        capAtBalance: true,
                        onErrorClear: () => setError(null),
                        balanceSymbol: selectedDepositAsset || activeCollateralSymbol,
                        balanceMaxDecimals: 6,
                        amountInputOverlay: (
                          <div className="absolute right-20 top-1/2 -translate-y-1/2 z-10 pointer-events-none">
                            {tempMaxWarning ? (
                              <div className="px-2.5 py-1 text-xs bg-[#FF8A7A]/90 border border-[#FF8A7A] text-white font-semibold whitespace-nowrap shadow-lg animate-pulse-once">
                                ⚠️ {tempMaxWarning}
                              </div>
                            ) : (
                              <div className="px-2.5 py-1 text-xs invisible whitespace-nowrap">⚠️ Max: 0.0000</div>
                            )}
                          </div>
                        ),
                        customHandleMax: handleMaxClick,
                        customHandleChange: handleAmountChange,
                      }}
                      afterAmount={
                        <>
                          {showPermitToggle ? (
                            <DepositPermitToggle
                              mode={
                                showDepositPermitToggle ? "deposit" : "redemption"
                              }
                              enabled={permitEnabled}
                              onToggle={() => setPermitEnabled((prev) => !prev)}
                              disabled={isProcessing}
                              disableReason={disableReason}
                            />
                          ) : null}
                          {!isDirectPeggedDeposit &&
                          mintValidation.message &&
                          mintValidation.status === "pending" ? (
                            <div className="mt-2 rounded-lg border border-[#1E4775]/15 bg-white/80 px-2.5 py-2 text-xs leading-snug text-[#1E4775]/70">
                              {mintValidation.message}
                            </div>
                          ) : null}
                        </>
                      }
                    />
                    {/* Swap Preview - show when using any token deposit (always visible when swap asset is selected) */}
                      {anyTokenDeposit.needsSwap && (() => {
                        const targetToken = anyTokenDeposit.swapTargetToken === "ETH" ? "ETH" : "USDC";
                        const targetDecimals = targetToken === "USDC" ? 6 : 18;
                        const toAmountFormatted = anyTokenDeposit.swapQuote && anyTokenDeposit.swapQuote.toAmount > 0n
                          ? Number(anyTokenDeposit.swapQuote.toAmount) / (10 ** targetDecimals)
                          : 0;
                        
                        return (
                          <div className="p-2 bg-blue-50 border border-blue-200 space-y-1 text-xs">
                            <div className="flex items-center justify-between">
                              <span className="text-blue-700">Swap via ParaSwap:</span>
                              <span className="font-mono text-blue-900">
                                {toAmountFormatted > 0 
                                  ? `${toAmountFormatted.toFixed(targetDecimals === 6 ? 2 : 6)} ${targetToken}`
                                  : `0.${'0'.repeat(targetDecimals === 6 ? 2 : 6)} ${targetToken}`}
                              </span>
                            </div>
                            <div className="flex items-center justify-between">
                              <span className="text-blue-700">Slippage Tolerance:</span>
                              {showSlippageInput ? (
                                <div className="flex items-center gap-1">
                                  <input
                                    type="text"
                                    value={slippageInputValue}
                                    onChange={(e) => {
                                      const input = e.target.value;
                                      // Allow empty, numbers, and decimal point
                                      if (input === "" || /^\d*\.?\d*$/.test(input)) {
                                        setSlippageInputValue(input);
                                      }
                                    }}
                                    onBlur={() => {
                                      const val = parseFloat(slippageInputValue);
                                      if (!isNaN(val) && val >= 0.1 && val <= 50) {
                                        setSlippageTolerance(val);
                                      } else {
                                        // Reset to current valid value if invalid
                                        setSlippageInputValue(slippageTolerance.toFixed(1));
                                      }
                                      setShowSlippageInput(false);
                                    }}
                                    onKeyDown={(e) => {
                                      if (e.key === 'Enter') {
                                        const val = parseFloat(slippageInputValue);
                                        if (!isNaN(val) && val >= 0.1 && val <= 50) {
                                          setSlippageTolerance(val);
                                        } else {
                                          setSlippageInputValue(slippageTolerance.toFixed(1));
                                        }
                                        setShowSlippageInput(false);
                                      } else if (e.key === 'Escape') {
                                        setSlippageInputValue(slippageTolerance.toFixed(1));
                                        setShowSlippageInput(false);
                                      }
                                    }}
                                    autoFocus
                                    className="w-16 px-1 py-0.5 text-right font-mono text-blue-900 border border-blue-300 focus:outline-none focus:border-blue-500"
                                  />
                                  <span className="text-blue-900">%</span>
                                </div>
                              ) : (
                                <button
                                  onClick={() => {
                                    setSlippageInputValue(slippageTolerance.toFixed(1));
                                    setShowSlippageInput(true);
                                  }}
                                  className="font-mono text-blue-900 hover:text-blue-600 underline decoration-dotted cursor-pointer"
                                >
                                  {slippageTolerance.toFixed(1)}%
                                </button>
                              )}
                            </div>
                            <div className="flex items-center justify-between">
                              <span className="text-blue-700">ParaSwap Fee:</span>
                              <span className="font-mono text-blue-700">
                                {anyTokenDeposit.swapQuote?.fee ? anyTokenDeposit.swapQuote.fee.toFixed(2) : "0.00"}%
                              </span>
                            </div>
                          </div>
                        );
                      })()}

                      <ReservedErrorSlot message={error} />
                    </div>

                {/* Page 2: Deposit — reward token + stability pool */}
                {!mintOnly ? (
                <div
                  className={
                    activeTab === "deposit" && flowPage === 2
                      ? undefined
                      : "hidden"
                  }
                  aria-hidden={activeTab !== "deposit" || flowPage !== 2}
                >
                      {!skipRewardStep && rewardTokenOptions.length > 1 ? (
                        <div className={ANCHOR_MODAL_CARD_STACK}>
                          <div
                            className={DEPOSIT_SEGMENT_TRACK_CLASS}
                            role="tablist"
                            aria-label="Reward token"
                          >
                            {rewardTokenOptions.map(({ token, maxAPR }) => {
                              const active = selectedRewardToken === token;
                              return (
                                <button
                                  key={token}
                                  type="button"
                                  role="tab"
                                  aria-selected={active}
                                  disabled={isProcessing}
                                  onClick={() => {
                                    setSelectedRewardToken(token);
                                    setSelectedStabilityPool(null);
                                    setDepositInStabilityPool(false);
                                  }}
                                  className={`flex flex-1 flex-col items-center justify-center gap-0.5 rounded-md py-2 text-xs font-semibold transition disabled:opacity-50 ${
                                    active
                                      ? "bg-white/90 backdrop-blur-sm text-[#1E4775] shadow-sm"
                                      : "bg-transparent text-[#94a3b8] hover:text-[#64748b]"
                                  }`}
                                >
                                  <span className="flex items-center gap-1.5">
                                    <TokenLogo symbol={token} size={16} />
                                    {token}
                                  </span>
                                  {maxAPR !== undefined && !isNaN(maxAPR) ? (
                                    <span className="text-[10px] font-normal tabular-nums">
                                      up to {formatAPR(maxAPR)} APR
                                    </span>
                                  ) : null}
                                </button>
                              );
                            })}
                          </div>
                          {selectedRewardToken ? (
                            <p className="text-center text-[11px] leading-snug text-[#1E4775]/65">
                              Max APR for {selectedRewardToken}:{" "}
                              <span className="font-semibold tabular-nums text-[#1E4775]">
                                {(() => {
                                  const opt = rewardTokenOptions.find(
                                    (o) => o.token === selectedRewardToken,
                                  );
                                  return opt?.maxAPR !== undefined &&
                                    !isNaN(opt.maxAPR)
                                    ? formatAPR(opt.maxAPR)
                                    : "—";
                                })()}
                              </span>
                            </p>
                          ) : (
                            <p className="text-center text-[11px] text-[#1E4775]/50">
                              Select a reward token to see pool options
                            </p>
                          )}
                        </div>
                      ) : null}
                      {zapSpAllowlistPending && useZap && (
                        <InfoCallout variant="info">
                          Stability pool zap deposits are temporarily unavailable for
                          this market while pool allowlists are finalized. You can
                          still mint to your wallet and deposit to a pool in a
                          separate step.
                        </InfoCallout>
                      )}
                      {selectedRewardToken || isDirectPeggedDeposit ? (
                        <div className={ANCHOR_MODAL_CARD_STACK}>
                          <DepositStabilityPoolCard
                            pools={filteredPools.map((pool) => ({
                              marketId: pool.marketId,
                              marketName: pool.marketName,
                              poolType: pool.poolType,
                              apr: pool.apr,
                              tvl: pool.tvl,
                              rewardTokens: pool.rewardTokens,
                            }))}
                            selected={selectedStabilityPool}
                            onSelect={(pool) => {
                              const prev = selectedStabilityPool;
                              const isNewPool =
                                !prev ||
                                prev.marketId !== pool.marketId ||
                                prev.poolType !== pool.poolType;
                              setSelectedStabilityPool(pool);
                              setDepositInStabilityPool(true);
                              setStabilityPoolType(pool.poolType);
                              if (isNewPool) {
                                setStep("input");
                                setError(null);
                                setTxHash(null);
                                setTxHashes({});
                                progress.reset();
                                setProgressConfig({
                                  ...defaultProgressConfig,
                                });
                              }
                            }}
                            disabled={isProcessing}
                            showMarketName={marketsForToken.length > 1}
                            peggedTokenPrice={
                              peggedTokenPrice as bigint | undefined
                            }
                            pegTargetUsdWei={pegTargetUsdWei}
                            isPoolDataLoading={isPoolDataLoading}
                            isRewardDataLoading={isRewardDataLoading}
                            emptyMessage={
                              isDirectPeggedDeposit
                                ? "No stability pools available for this market."
                                : `No pools found with ${selectedRewardToken} rewards. Please select a different reward token.`
                            }
                          />

                        {/* Deposit Limit Warning */}
                        {depositLimitWarning && (
                          <div className="mt-2 p-2 border text-xs bg-yellow-50 border-yellow-300 text-yellow-800">
                            <div className="font-semibold mb-1">ℹ️ Deposit amount adjusted</div>
                            <div>{depositLimitWarning}</div>
                          </div>
                        )}

                        {/* Fee Warning */}
                        {!depositLimitWarning &&
                          mintValidation.status !== "blocked" &&
                          feePercentage !== undefined &&
                          feePercentage > 2 && (
                          <div className={`mt-2 p-2 border text-xs ${
                            feePercentage > 50
                              ? "bg-red-100 border-red-400 text-red-800" 
                              : "bg-red-50 border-red-200 text-red-700"
                          }`}>
                            {feePercentage > 50 ? (
                              <>
                                <div className="font-semibold mb-1">🚫 Deposit amount too large</div>
                                <div>
                                  This deposit would bring the collateral ratio too low, resulting in a {feePercentage.toFixed(1)}% fee. 
                                  Please reduce your deposit amount to continue.
                                </div>
                              </>
                            ) : (
                              <>
                                ⚠️ High fee warning: Fees above 2% may significantly impact your returns
                              </>
                            )}
                          </div>
                        )}

                        {/* Reserved so reject state does not grow the panel */}
                        <ReservedErrorSlot message={error} className="mt-3" />
                      </div>
                    ) : (
                      <div className={ANCHOR_MODAL_CARD_STACK}>
                        <ReservedErrorSlot message={error} className="mt-2" />
                      </div>
                    )}
                </div>
                ) : null}

                {simpleMode &&
                activeTab === "deposit" &&
                isMintReviewFlowPage ? (
                  <div className={DEPOSIT_SEGMENT_STACK_CLASS}>
                    <AnchorFlowReviewStep
                      bands={mintReviewModel.bands}
                      fees={mintReviewModel.fees}
                      steps={mintReviewModel.steps}
                      stepsFooterHint={mintReviewModel.footerHint}
                    />
                    {error ? (
                      <ErrorBanner message={error} className="mt-2" />
                    ) : null}
                  </div>
                ) : null}

                    <div
                      className={
                        (activeTab === "withdraw" || activeTab === "sell") &&
                        (step === "input" || step === "error")
                          ? undefined
                          : "hidden"
                      }
                      aria-hidden={
                        !(
                          (activeTab === "withdraw" || activeTab === "sell") &&
                          (step === "input" || step === "error")
                        )
                      }
                    >
                    {simpleMode && (activeTab === "withdraw" || activeTab === "sell") ? (
                      <div className={DEPOSIT_SEGMENT_STACK_CLASS}>
                        {flowPage === 1 || !selectedRedeemPositionDisplay ? (
                          <AnchorRedeemPositionList
                            positions={redeemPositions}
                            peggedTokenSymbol={peggedTokenSymbol}
                            selectedKey={selectedRedeemPositionKey}
                            disabled={isProcessing}
                            onSelect={handleSelectRedeemPosition}
                          />
                        ) : isRedeemReviewFlowPage ? (
                          <div className="space-y-2.5">
                            <AnchorFlowReviewStep
                              bands={redeemReviewModel.bands}
                              fees={redeemReviewModel.fees}
                              steps={redeemReviewModel.steps}
                              stepsFooterHint={redeemReviewModel.footerHint}
                            />
                          </div>
                        ) : isRedeemRouteFlowPage ? (
                          <AnchorRedeemRouteStep
                            options={redeemRouteOptions}
                            selectedMarketId={selectedRedeemMarketId || null}
                            autoMode={redeemMarketSelectionMode === "auto"}
                            recommendedMarketId={recommendedRedeemMarketId}
                            disabled={isProcessing}
                            onSelectAuto={() =>
                              handleSellMarketSelectChange("auto")
                            }
                            onSelectMarket={(marketId) =>
                              handleSellMarketSelectChange(marketId)
                            }
                          />
                        ) : (
                          <AnchorRedeemPositionStep
                            position={selectedRedeemPositionDisplay}
                            peggedTokenSymbol={peggedTokenSymbol}
                            showAmount={redeemStepShowAmount}
                            amount={redeemStepAmountValue}
                            onAmountChange={handleRedeemPositionAmountChange}
                            onMax={handleRedeemPositionMax}
                            disabled={isProcessing}
                            actionKind={redeemStepActionKind}
                            showEarlyWithdrawToggle={
                              selectedRedeemPositionDisplay.kind === "pool" &&
                              !selectedRedeemPositionDisplay.windowOpen &&
                              selectedRedeemPositionDisplay.requestStatus
                                ?.state !== "open"
                            }
                            earlyWithdrawEnabled={earlyWithdraw1PctEnabled}
                            onEnableEarlyWithdraw={enableRedeemEarlyWithdraw}
                            onDisableEarlyWithdraw={disableRedeemEarlyWithdraw}
                            showWithdrawOnlyToggle={
                              selectedRedeemPositionDisplay.kind === "pool" &&
                              redeemStepShowAmount &&
                              (selectedRedeemPositionDisplay.windowOpen ||
                                earlyWithdraw1PctEnabled)
                            }
                            withdrawOnly={withdrawOnly}
                            onWithdrawOnlyChange={setWithdrawOnly}
                            onChangePosition={handleBackToRedeemPositions}
                            withdrawalDelayLabel={
                              selectedRedeemWithdrawalTiming.delayLabel
                            }
                            withdrawalDurationLabel={
                              selectedRedeemWithdrawalTiming.durationLabel
                            }
                          />
                        )}
                      </div>
                    ) : null}

                    {simpleMode && error ? (
                      <ErrorBanner message={error} className="mt-2" />
                    ) : null}
                    </div>
                  </>
                }
                overview={
                  isMintReviewFlowPage || isRedeemReviewFlowPage
                    ? null
                    : activeTab === "deposit" ? (
                    <div className="flex flex-col gap-1.5">
                      {marketHealth ? (
                        <AnchorMarketHealthStrip
                          collateralRatio={marketHealth.collateralRatio}
                          maxMintableUsd={marketHealth.maxMintableUsd}
                          maxMintableHa={marketHealth.maxMintableHa}
                          maxMintableHaSymbol={marketHealth.maxMintableHaSymbol}
                          healthStatus={marketHealth.healthStatus}
                          liquidityStatus={marketHealth.liquidityStatus}
                          isLoading={marketHealth.isLoading}
                        />
                      ) : null}
                      <AnchorBuyTransactionOverview
                        {...(depositBuyOverview ?? {
                          receiveAmount: null,
                          receiveSymbol: peggedTokenSymbol,
                          emptyMessage:
                            "Enter an amount to see what you'll receive.",
                        })}
                      />
                    </div>
                  ) : withdrawTransactionOverview ? (
                    <DepositTransactionOverview
                      {...withdrawTransactionOverview}
                    />
                  ) : null
                }
                footer={
                  step === "success" ? null : (
                    <DepositActionFooter
                      layout={embedded ? "embedded" : "modal"}
                      action={
                        activeTab === "deposit"
                          ? flowPage === 1
                            ? step1PrimaryAction
                            : isMintReviewFlowPage
                              ? mintReviewPrimaryAction
                              : depositPagePrimaryAction
                          : flowPage === 1
                            ? withdrawPage1PrimaryAction
                            : withdrawPrimaryAction
                      }
                      onSubmit={
                        activeTab === "deposit"
                          ? flowPage === 1
                            ? handleContinueStep1
                            : isMintReviewFlowPage
                              ? handleMint
                              : handleContinueDepositPage
                          : flowPage === 1
                            ? withdrawOnly
                              ? handleAction
                              : handleContinueToSell
                            : isRedeemReviewFlowPage
                              ? handleAction
                              : isRedeemRouteFlowPage
                                ? handleContinueToRedeemReview
                                : isRedeemConfirmFlowPage &&
                                    needsRedeemRouteStep
                                  ? handleContinueToRedeemRoute
                                  : handleContinueToRedeemReview
                      }
                      onRetry={
                        activeTab === "deposit"
                          ? flowPage === 1
                            ? handleContinueStep1
                            : isMintReviewFlowPage
                              ? handleMint
                              : handleContinueDepositPage
                          : flowPage === 1
                            ? withdrawOnly
                              ? handleAction
                              : handleContinueToSell
                            : isRedeemReviewFlowPage
                              ? handleAction
                              : isRedeemRouteFlowPage
                                ? handleContinueToRedeemReview
                                : isRedeemConfirmFlowPage &&
                                    needsRedeemRouteStep
                                  ? handleContinueToRedeemRoute
                                  : handleContinueToRedeemReview
                      }
                      feeFooter={
                        activeTab === "deposit"
                          ? buyFeeFooter
                          : isRedeemConfirmFlowPage ||
                              isRedeemRouteFlowPage ||
                              isRedeemReviewFlowPage ||
                              (!simpleMode &&
                                (flowPage === 2 || activeTab === "sell"))
                            ? withdrawFeeFooter
                            : null
                      }
                    />
                  )
                }
                footerDisabled={isProcessing}
              />
            ) : (
              <>
                {activeTab === "deposit" && (
                  <DepositModalFlowOverview parts={depositFlowParts} />
                )}

                {/* Transaction Status List */}
                {(step === "withdrawing" || step === "redeeming") &&
                  transactionSteps.length > 0 && (
                    <div className="space-y-3">
                      <div className="text-sm font-medium text-[#1E4775] mb-3">
                        Transaction Status:
                      </div>
                      {transactionSteps.map((txStep) => (
                        <div
                          key={txStep.id}
                          className="p-3 rounded-md bg-[#17395F]/5 border border-[#17395F]/20"
                        >
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              {txStep.status === "pending" && (
                                <div className="w-4 h-4 border-2 border-[#1E4775]/30 rounded-full" />
                              )}
                              {txStep.status === "processing" && (
                                <div className="w-4 h-4 border-2 border-[#1E4775] border-t-transparent rounded-full animate-spin" />
                              )}
                              {txStep.status === "success" && (
                                <div className="w-4 h-4 bg-green-500 rounded-full flex items-center justify-center">
                                  <svg
                                    className="w-3 h-3 text-white"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                  >
                                    <path
                                      strokeLinecap="round"
                                      strokeLinejoin="round"
                                      strokeWidth={2}
                                      d="M5 13l4 4L19 7"
                                    />
                                  </svg>
                                </div>
                              )}
                              {txStep.status === "error" && (
                                <div className="w-4 h-4 bg-red-500 rounded-full flex items-center justify-center">
                                  <svg
                                    className="w-3 h-3 text-white"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                  >
                                    <path
                                      strokeLinecap="round"
                                      strokeLinejoin="round"
                                      strokeWidth={2}
                                      d="M6 18L18 6M6 6l12 12"
                                    />
                                  </svg>
                                </div>
                              )}
                              <span className="text-sm text-[#1E4775] font-medium">
                                {txStep.label}
                              </span>
                            </div>
                            {txStep.hash && (
                              <a
                                href={`https://etherscan.io/tx/${txStep.hash}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-xs text-[#1E4775]/70 hover:text-[#1E4775] underline"
                              >
                                View
                              </a>
                            )}
                          </div>
                          {txStep.error && (
                            <div className="mt-2 text-xs text-red-600">
                              {txStep.error}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  )}

                    {/* Amount Input - Only for Deposit Tab */}
                {activeTab === "deposit" && (
                  <div className="space-y-2">
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-[#1E4775]/70">Amount</span>
                      <span className="text-[#1E4775]/70">
                        Balance: {formatEther(balance)}{" "}{balanceSymbol}
                      </span>
                    </div>
                    <div className="relative">
                      <input
                        type="text"
                        value={amount}
                        onChange={handleAmountChange}
                        placeholder="0.0"
                        className={`w-full px-3 pr-20 py-2 bg-white/85 backdrop-blur-sm text-[#1E4775] border ${
                          error ? "border-red-500" : "border-[#1E4775]/30"
                        } focus:border-[#1E4775] focus:ring-2 focus:ring-[#1E4775]/20 focus:outline-none transition-all text-lg font-mono`}
                        disabled={isProcessing}
                      />
                      {/* Warning - always reserve space to prevent layout shift */}
                      <div className="absolute right-16 top-1/2 -translate-y-1/2 z-10 pointer-events-none">
                        {tempMaxWarning ? (
                          <div className="px-2.5 py-1 text-xs bg-[#FF8A7A]/90 border border-[#FF8A7A] text-white font-semibold whitespace-nowrap shadow-lg animate-pulse-once">
                            ⚠️ {tempMaxWarning}
                          </div>
                        ) : (
                          <div className="px-2.5 py-1 text-xs invisible whitespace-nowrap">
                            {/* Invisible placeholder to reserve space */}
                            ⚠️ Max: 0.0000
                          </div>
                        )}
                      </div>
                      <button
                        onClick={handleMaxClick}
                        className="absolute right-2 top-1/2 -translate-y-1/2 px-2 py-1 text-xs rounded-md bg-[#FF8A7A] hover:bg-[#FF6B5A] text-white transition-colors disabled:bg-gray-300 disabled:text-gray-500"
                        disabled={isProcessing}
                      >
                        MAX
                      </button>
                    </div>
                    <div className="text-right text-xs text-[#1E4775]/50">
                      {balanceSymbol}
                    </div>
                    
                    {/* Transaction Overview - Always show on first step of deposit tab */}
                    {activeTab === "deposit" && !simpleMode && (
                      <div className="mt-2 space-y-2">
                        <label className="mb-1.5 block text-sm font-bold text-[#1E4775]">
                          Transaction Overview
                        </label>
                        <div className="rounded-md border border-[#1E4775]/12 bg-white p-2.5">
                          <div className="space-y-2 text-sm">
                            {/* You will receive */}
                            {expectedOutput && amount && parseFloat(amount) > 0 ? (
                              <div className="flex justify-between items-center">
                                <span className="text-sm font-medium text-[#1E4775]/70">
                                  You will receive:
                                </span>
                                <span className="text-xl font-bold text-[#1E4775] font-mono">
                                  {(() => {
                                    const outputAmount = Number(formatEther(expectedOutput));
                                    // For haETH, use ETH price directly; for other ha tokens, use pegged token price
                                    let usdValue = 0;
                                    if (outputSymbol.toLowerCase().includes("haeth")) {
                                      usdValue = outputAmount * (ethPrice || 0);
                                    } else {
                                      const peggedPriceUSD = peggedTokenPriceUsdWei > 0n
                                        ? Number(formatUnits(peggedTokenPriceUsdWei, 18))
                                        : 0;
                                      usdValue = outputAmount * peggedPriceUSD;
                                    }
                                    return `${outputAmount.toFixed(6)} ${outputSymbol}${usdValue > 0 ? ` ($${usdValue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })})` : ""}`;
                                  })()}
                                </span>
                              </div>
                            ) : (
                              <div className="flex justify-between items-center">
                                <span className="text-sm font-medium text-[#1E4775]/70">
                                  You will receive:
                                </span>
                                <span className="text-xl font-bold text-[#1E4775] font-mono">
                                  ...
                                </span>
                              </div>
                            )}
                            {/* Conversion: "X fxUSD ≈ Y haETH" — mint only */}
                            {expectedOutput && expectedOutput > 0n && amount && parseFloat(amount) > 0 && (
                              <div className="text-xs text-[#1E4775]/50 italic text-right">
                                ({parseFloat(amount).toFixed(6)} {selectedDepositAsset || collateralSymbol} ≈ {Number(formatEther(expectedOutput)).toFixed(6)} {outputSymbol})
                              </div>
                            )}
                            {/* Mint fee */}
                            {feePercentage !== undefined && amount && parseFloat(amount) > 0 && (
                              <>
                                {expectedOutput && <div className="border-t border-[#1E4775]/20"></div>}
                                <div className="flex justify-between items-center text-xs">
                                  <span className="text-[#1E4775]/70">
                                    Mint fee:
                                  </span>
                                  <span
                                    className={`font-bold font-mono ${
                                      feePercentage > 2
                                        ? "text-red-600"
                                        : "text-[#1E4775]"
                                    }`}
                                  >
                                    {(() => {
                                      const inputAmount = parseFloat(amount);
                                      const feeAmount = inputAmount * (feePercentage / 100);
                                      // Calculate deposit token price
                                      let depositTokenPriceUSD = 0;
                                      const assetLower = (selectedDepositAsset || collateralSymbol).toLowerCase();
                                      if (assetLower === "eth" || assetLower === "weth") {
                                        depositTokenPriceUSD = ethPrice || 0;
                                      } else if (assetLower === "wsteth" || assetLower === "steth") {
                                        depositTokenPriceUSD = wstETHPrice || 0;
                                      } else if (assetLower === "fxsave") {
                                        depositTokenPriceUSD = fxSAVEPrice || 0;
                                      } else if (assetLower === "usdc" || assetLower === "fxusd") {
                                        depositTokenPriceUSD = 1.0;
                                      }
                                      const feeUSD = feeAmount * depositTokenPriceUSD;
                                      const depositTokenSymbol = selectedDepositAsset || collateralSymbol;
                                      return (
                                        <>
                                          {feePercentage.toFixed(2)}% - {feeAmount > 0 ? `${feeAmount.toFixed(6)} ${depositTokenSymbol}` : "..."} ({feeUSD > 0 ? `$${feeUSD.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}` : "..."})
                                          {feePercentage > 2 && " ⚠️"}
                                        </>
                                      );
                                    })()}
                                  </span>
                                </div>
                              </>
                            )}
                          </div>
                        </div>
                      </div>
                    )}

                    {expectedOutput &&
                      ((amount && parseFloat(amount) > 0) ||
                        (activeTab === "withdraw" &&
                          redeemInputAmount &&
                          redeemInputAmount > 0n)) &&
                      activeTab === "deposit" && !simpleMode && (
                        /* Regular simple mode display (non-first-step deposit or withdraw) */
                        <div className="mt-2 space-y-2">
                          <div className="flex justify-between items-center">
                            <span className="text-sm font-medium text-[#1E4775]/70">
                              {simpleMode &&
                              activeTab === "deposit" &&
                              depositInStabilityPool
                                ? `You'll receive:`
                                : activeTab === "withdraw" && withdrawOnly
                                ? "You will receive (anchor tokens):"
                                : "You will receive:"}
                            </span>
                            <span className="text-lg font-bold text-[#1E4775] font-mono">
                              {(() => {
                                const outputAmount = Number(formatEther(expectedOutput));
                                // Calculate USD value
                                let usdValue = 0;
                                if (activeTab === "deposit") {
                                  // For deposit, use pegged token price in USD
                                  const peggedPriceUSD = peggedTokenPriceUsdWei > 0n
                                    ? Number(formatUnits(peggedTokenPriceUsdWei, 18))
                                    : 0;
                                  usdValue = outputAmount * peggedPriceUSD;
                                } else {
                                  // For withdraw, use collateral price
                                  const collateralLower = collateralSymbol.toLowerCase();
                                  let priceUSD = 0;
                                  if (collateralLower === "eth" || collateralLower === "weth") {
                                    priceUSD = ethPrice || 0;
                                  } else if (collateralLower === "wsteth" || collateralLower === "steth") {
                                    priceUSD = wstETHPrice || 0;
                                  } else if (collateralLower === "fxsave") {
                                    priceUSD = fxSAVEPrice || 0;
                                  } else if (collateralLower === "usdc" || collateralLower === "fxusd") {
                                    priceUSD = 1.0;
                                  }
                                  usdValue = outputAmount * priceUSD;
                                }
                                return `${outputAmount.toFixed(6)} ${outputSymbol}${usdValue > 0 ? ` ($${usdValue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })})` : ""}`;
                              })()}
                            </span>
                          </div>
                          {simpleMode &&
                            activeTab === "deposit" &&
                            depositInStabilityPool && (
                              <div className="text-xs text-[#1E4775]/60">
                                Deposited to:{" "}
                                {bestPoolType === "collateral"
                                  ? "Collateral"
                                  : "Sail"}
                                {" "}
                                pool (optimized for best yield)
                              </div>
                            )}
                        </div>
                      )}
                    {/* Fee Display - Advanced Mode (Deposit only - Withdraw uses dry-run box below) */}
                    {!simpleMode &&
                      activeTab === "deposit" &&
                      feePercentage !== undefined &&
                      amount &&
                      parseFloat(amount) > 0 && (
                        <div className="mt-2 pt-2 border-t border-[#1E4775]/20">
                          <div className="flex justify-between items-center text-xs">
                            <span className="text-[#1E4775]/70">
                              Mint fee:
                            </span>
                            <span
                              className={`font-bold font-mono ${
                                feePercentage > 2
                                  ? "text-red-600"
                                  : "text-[#1E4775]"
                              }`}
                            >
                              {(() => {
                                // Calculate USD value of fee
                                const inputAmount = parseFloat(amount);
                                const feeAmount = inputAmount * (feePercentage / 100);
                                // Calculate deposit token price based on selected asset
                                let depositTokenPriceUSD = 0;
                                if (selectedDepositAsset) {
                                  const assetLower = selectedDepositAsset.toLowerCase();
                                  if (assetLower === "eth" || assetLower === "weth") {
                                    depositTokenPriceUSD = ethPrice || 0;
                                  } else if (assetLower === "wsteth" || assetLower === "steth") {
                                    depositTokenPriceUSD = wstETHPrice || 0;
                                  } else if (assetLower === "fxsave") {
                                    depositTokenPriceUSD = fxSAVEPrice || 0;
                                  } else if (assetLower === "usdc" || assetLower === "fxusd") {
                                    depositTokenPriceUSD = 1.0;
                                  } else if (assetLower.includes("ha")) {
                                    // For ha tokens, use pegged token price in USD
                                    depositTokenPriceUSD = peggedTokenPriceUsdWei > 0n
                                      ? Number(formatUnits(peggedTokenPriceUsdWei, 18))
                                      : 0;
                                  }
                                }
                                const feeUSD = feeAmount * depositTokenPriceUSD;
                                return (
                                  <>
                                    {feePercentage.toFixed(2)}% ({feeUSD > 0 ? `$${feeUSD.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}` : "..."})
                                    {feePercentage > 2 && " ⚠️"}
                                  </>
                                );
                              })()}
                            </span>
                          </div>
                          {feePercentage > 2 && (
                            <div className="mt-2 text-xs text-red-600 font-medium">
                              ⚠️ High fee warning: Fees above 2% may
                              significantly impact your returns
                            </div>
                          )}
                        </div>
                      )}
                  </div>
                )}

                  {activeTab === "withdraw" && !simpleMode ? (
                  <div className="mt-3 mb-4 space-y-2">
                    <button
                      type="button"
                      onClick={() =>
                        setWithdrawOverviewExpanded((prev) => !prev)
                      }
                      className="mb-1 flex w-full items-center justify-between text-sm font-bold text-[#1E4775]"
                      aria-expanded={withdrawOverviewExpanded}
                    >
                      <span>Transaction Overview</span>
                      {withdrawOverviewExpanded ? (
                        <ChevronUp className="h-4 w-4 shrink-0 text-[#1E4775]/70" />
                      ) : (
                        <ChevronDown className="h-4 w-4 shrink-0 text-[#1E4775]/70" />
                      )}
                    </button>
                    <div
                      className={`rounded-lg border p-3 ${
                        redeemDryRun?.feePercentage !== undefined &&
                        redeemDryRun?.feePercentage > 2
                          ? "border-red-300 bg-red-50"
                          : "border-[#1E4775]/12 bg-white"
                      }`}
                    >
                      {(!amount || parseFloat(amount || "0") <= 0) &&
                        (!redeemInputAmount || redeemInputAmount === 0n) && (
                          <div className="text-xs text-[#1E4775]/70">
                            Enter an amount to see steps, receive, and fees.
                          </div>
                        )}

                      {redeemInputAmount &&
                        redeemInputAmount > 0n &&
                        redeemDryRunLoading && (
                          <div className="text-xs text-[#1E4775]/70">
                            Calculating fee...
                          </div>
                        )}

                      {redeemInputAmount &&
                        redeemInputAmount > 0n &&
                        !redeemDryRunLoading &&
                        redeemDryRunError && (
                          <div className="text-xs text-red-600 space-y-1">
                            <div>Fee unavailable (dry-run error)</div>
                            <div className="text-[11px] text-red-500/80 break-words">
                              {redeemDryRunError?.shortMessage ||
                                redeemDryRunError?.message ||
                                "Error calling redeemPeggedTokenDryRun"}
                            </div>
                          </div>
                        )}

                      {redeemInputAmount &&
                        redeemInputAmount > 0n &&
                        !redeemDryRunLoading &&
                        !redeemDryRun &&
                        !redeemDryRunError && (
                          <div className="text-xs text-[#1E4775]/70">
                            Fee unavailable
                          </div>
                        )}

                      {redeemInputAmount &&
                        redeemInputAmount > 0n &&
                        redeemDryRun && (
                          <div className="space-y-2 text-sm">
                            {redeemDryRun.isDisallowed && (
                              <div className="p-2 rounded-lg bg-red-50 border border-red-200 text-xs text-red-700">
                                ⚠️ Redemption currently disallowed (100% fee).
                                Please try again later.
                              </div>
                            )}

                            {withdrawOverviewExpanded &&
                              withdrawOverviewSteps.length > 0 && (
                              <div className="space-y-1.5 pb-2 border-b border-[#1E4775]/20">
                                {withdrawOverviewSteps.map((step) => (
                                  <div
                                    key={step.label}
                                    className="flex justify-between items-baseline gap-3 text-xs"
                                  >
                                    <span className="text-[#1E4775]/70">
                                      {step.label}
                                    </span>
                                    <span className="font-mono font-medium text-[#1E4775] text-right">
                                      {step.detail}
                                    </span>
                                  </div>
                                ))}
                              </div>
                            )}

                            <div
                              className={`flex justify-between items-start gap-3 ${
                                withdrawOverviewExpanded ? "pt-0.5" : ""
                              }`}
                            >
                              <span className="text-sm font-semibold text-[#1E4775]">
                                {redeemPreview?.isCapped
                                  ? "You will receive (this redeem)"
                                  : "You will receive"}
                              </span>
                              <div className="text-right">
                                {(() => {
                                  const outputSymbol = redeemCollateralSymbol;
                                  const outputAmount = Number(
                                    formatEther(
                                      redeemDryRun.netCollateralReturned || 0n
                                    )
                                  );
                                  const usdValue = amountToUSD(
                                    outputAmount,
                                    outputSymbol,
                                    withdrawRedeemPriceInputs
                                  );
                                  const estimatedTotal =
                                    redeemPreview?.isCapped
                                      ? Number(
                                          formatEther(
                                            redeemPreview.estimatedTotalWrapped
                                          )
                                        )
                                      : null;
                                  const estimatedUsd =
                                    estimatedTotal !== null
                                      ? amountToUSD(
                                          estimatedTotal,
                                          outputSymbol,
                                          withdrawRedeemPriceInputs
                                        )
                                      : 0;
                                  return (
                                    <>
                                      <div className="text-lg font-bold text-[#1E4775] font-mono leading-tight">
                                        {outputAmount.toFixed(6)} {outputSymbol}
                                      </div>
                                      {usdValue > 0 && (
                                        <div className="text-xs text-[#1E4775]/50 font-mono">
                                          ~$
                                          {usdValue.toLocaleString(undefined, {
                                            minimumFractionDigits: 2,
                                            maximumFractionDigits: 2,
                                          })}
                                        </div>
                                      )}
                                      {withdrawOverviewExpanded &&
                                        estimatedTotal !== null &&
                                        estimatedTotal > outputAmount && (
                                          <div className="text-[11px] text-[#1E4775]/60 font-mono mt-1">
                                            ≈ {estimatedTotal.toFixed(6)}{" "}
                                            {outputSymbol} total if all{" "}
                                            {peggedTokenSymbol} is redeemed
                                            {estimatedUsd > 0
                                              ? ` (~$${estimatedUsd.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })})`
                                              : ""}
                                          </div>
                                        )}
                                    </>
                                  );
                                })()}
                              </div>
                            </div>

                            {withdrawOverviewExpanded && (
                            <div className="space-y-1 text-xs pt-2 border-t border-[#1E4775]/20">
                              {showEarlyWithdrawalFees && (
                                <>
                                  {earlyWithdrawalFees.map((fee, idx) => {
                                    const feeAmount = Number(
                                      formatEther(fee.amount)
                                    );
                                    const peggedPriceUSD =
                                      peggedTokenPriceUsdWei > 0n
                                        ? Number(
                                            formatUnits(
                                              peggedTokenPriceUsdWei,
                                              18
                                            )
                                          )
                                        : 0;
                                    const feeUSD = amountToUSD(
                                      feeAmount,
                                      peggedTokenSymbol,
                                      {
                                        ethPrice: ethPrice ?? 0,
                                        peggedPriceUSD,
                                      }
                                    );
                                    return (
                                      <div
                                        key={`${fee.poolType}-${idx}`}
                                        className="flex justify-between items-center gap-2"
                                      >
                                        <span className="text-[#1E4775]/70">
                                          Early withdrawal fee
                                        </span>
                                        <span className="font-bold font-mono text-[#1E4775] text-right">
                                          {fee.feePercent.toFixed(2)}% ·{" "}
                                          {feeAmount.toFixed(6)}{" "}
                                          {peggedTokenSymbol}
                                          {feeUSD > 0
                                            ? ` (~$${feeUSD.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })})`
                                            : ""}
                                        </span>
                                      </div>
                                    );
                                  })}
                                </>
                              )}

                              {redeemDryRun.feePercentage !== undefined && (
                                <div className="flex justify-between items-center gap-2">
                                  <span className="text-[#1E4775]/70">
                                    Redemption fee
                                  </span>
                                  <span
                                    className={`font-bold font-mono text-right ${
                                      redeemDryRun.feePercentage > 2
                                        ? "text-red-600"
                                        : "text-[#1E4775]"
                                    }`}
                                  >
                                    {(() => {
                                      const feeAmount = Number(
                                        formatEther(redeemDryRun.fee)
                                      );
                                      const feeUSD = amountToUSD(
                                        feeAmount,
                                        redeemCollateralSymbol,
                                        withdrawRedeemPriceInputs
                                      );
                                      return (
                                        <>
                                          {redeemDryRun.feePercentage.toFixed(2)}% ·{" "}
                                          {feeAmount.toFixed(6)}{" "}
                                          {redeemCollateralSymbol}
                                          {feeUSD > 0
                                            ? ` (~$${feeUSD.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })})`
                                            : ""}
                                          {redeemDryRun.feePercentage > 2 &&
                                            " ⚠️"}
                                        </>
                                      );
                                    })()}
                                  </span>
                                </div>
                              )}

                              {redeemDryRun.discountPercentage > 0 && (
                                <div className="flex justify-between items-center text-green-700">
                                  <span>Bonus</span>
                                  <span className="font-bold font-mono">
                                    {redeemDryRun.discountPercentage.toFixed(2)}%
                                    ({Number(formatEther(redeemDryRun.discount)).toFixed(6)}{" "}
                                    {redeemCollateralSymbol})
                                  </span>
                                </div>
                              )}
                            </div>
                            )}
                          </div>
                        )}
                    </div>
                  </div>
                  ) : null}

                {/* Error - beneath transaction overview (withdraw) */}
                {activeTab === "withdraw" && error && !simpleMode && (
                  <ErrorBanner message={error} className="mt-3" />
                )}

                {/* Simple Mode Info - Show optimized selection */}
                {activeTab === "deposit" &&
                  simpleMode &&
                  depositInStabilityPool && (
                    <div className="mt-1.5 p-2 bg-[rgb(var(--surface-selected-rgb))]/30 border border-[rgb(var(--surface-selected-border-rgb))]/50">
                      <p className="text-xs text-[#1E4775]/70">
                        Optimized for best yield: Depositing to{" "}
                        <span className="font-semibold">
                          {bestPoolType === "collateral"
                            ? "Collateral"
                            : "Sail"}
                        </span>
                        {" "}
                        pool
                      </p>
                    </div>
                  )}

                {activeTab === "withdraw" &&
                  !simpleMode &&
                  step !== "success" && (
                    <div className="flex gap-3 pt-5 border-t border-[#1E4775]/20">
                      {isProcessing ? (
                        <button
                          disabled
                          className="w-full py-2 px-4 bg-[#FF8A7A]/50 text-white font-semibold cursor-not-allowed"
                        >
                          Processing...
                        </button>
                      ) : step === "error" ? (
                        <button
                          onClick={handleAction}
                          className="w-full py-2 px-4 bg-[#FF8A7A] text-white font-semibold hover:bg-[#FF6B5A] transition-colors"
                        >
                          Try Again
                        </button>
                      ) : (
                        <>
                          {step !== "input" && (
                            <button
                              onClick={handleBackToWithdrawInput}
                              className="shrink-0 py-2 px-4 rounded-md bg-white/85 backdrop-blur-sm text-[#1E4775] border-2 border-[#1E4775]/30 font-semibold hover:bg-[#1E4775]/5 transition-colors"
                            >
                              Back
                            </button>
                          )}
                          <button
                            onClick={handleAction}
                            disabled={isButtonDisabled()}
                            className={`py-3 px-4 rounded-md bg-[#FF8A7A] text-white font-semibold hover:bg-[#FF6B5A] transition-colors disabled:bg-gray-300 disabled:text-gray-500 disabled:cursor-not-allowed ${
                              step === "input" ? "w-full" : "flex-1"
                            }`}
                          >
                            {getButtonText()}
                          </button>
                        </>
                      )}
                    </div>
                  )}

                {/* Mint Only / Deposit Options - Only for Deposit Tab (Advanced Mode) */}
                {activeTab === "deposit" && !simpleMode && !isDirectPeggedDeposit && (
                  <div className="space-y-2 pt-2 border-t border-[#1E4775]/10">
                    <label className="flex items-center gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={mintOnly}
                        onChange={(e) => {
                          setMintOnly(e.target.checked);
                          setDepositInStabilityPool(!e.target.checked);
                          setError(null);
                          setStep("input");
                        }}
                        className="w-5 h-5 text-[#1E4775] border-[#1E4775]/30 focus:ring-2 focus:ring-[#1E4775]/20 focus:ring-offset-0 cursor-pointer"
                        disabled={isProcessing}
                      />
                      <span className="text-sm font-medium text-[#1E4775]">
                        Mint only (do not deposit to stability pool)
                      </span>
                    </label>

                    {!mintOnly && (
                      <label className="flex items-center gap-3 cursor-pointer pl-8">
                        <input
                          type="checkbox"
                          checked={depositInStabilityPool}
                          onChange={(e) =>
                            setDepositInStabilityPool(e.target.checked)
                          }
                          className="w-5 h-5 text-[#1E4775] border-[#1E4775]/30 focus:ring-2 focus:ring-[#1E4775]/20 focus:ring-offset-0 cursor-pointer"
                          disabled={isProcessing}
                        />
                        <span className="text-sm font-medium text-[#1E4775]">
                          Deposit in stability pool
                        </span>
                      </label>
                    )}

                    {depositInStabilityPool && (
                      <div className="space-y-3 pl-8">
                        {/* Toggle for Collateral vs Sail */}
                        <div className="flex items-center gap-3">
                          <span className="text-xs text-[#1E4775]/70">
                            Pool type:
                          </span>
                          <div className="flex items-center rounded-md overflow-hidden bg-[#17395F]/10 p-1">
                            <button
                              type="button"
                              onClick={() => setStabilityPoolType("collateral")}
                              disabled={isProcessing}
                              className={`px-3 py-1.5 text-xs font-medium transition-all ${
                                stabilityPoolType === "collateral"
                                  ? "bg-[#1E4775] text-white shadow-sm"
                                  : "text-[#1E4775]/70 hover:text-[#1E4775]"
                              } disabled:opacity-50 disabled:cursor-not-allowed`}
                            >
                              Collateral
                            </button>
                            <button
                              type="button"
                              onClick={() => setStabilityPoolType("sail")}
                              disabled={isProcessing}
                              className={`px-3 py-1.5 text-xs font-medium transition-all ${
                                stabilityPoolType === "sail"
                                  ? "bg-[#1E4775] text-white shadow-sm"
                                  : "text-[#1E4775]/70 hover:text-[#1E4775]"
                              } disabled:opacity-50 disabled:cursor-not-allowed`}
                            >
                              Sail
                            </button>
                          </div>
                        </div>

                        {/* APR Display */}
                        <div className="p-2 bg-[rgb(var(--surface-selected-rgb))]/20 border border-[rgb(var(--surface-selected-border-rgb))]/30">
                          <div className="flex items-center justify-between">
                            <span className="text-xs text-[#1E4775]/70">
                              Pool APR:
                            </span>
                            <span className="text-sm font-bold text-[#1E4775]">
                              {stabilityPoolAddress
                                ? advancedStabilityPoolAprReadsEnabled &&
                                  !advancedStabilityPoolAprReads
                                  ? "Loading..."
                                  : formatAPR(stabilityPoolAPR)
                                : "-"}
                            </span>
                          </div>
                        </div>

                        {/* Explainer */}
                        <div className="p-2 rounded-md bg-[#17395F]/5 border border-[#17395F]/20">
                          <p className="text-xs text-[#1E4775]/80 leading-relaxed">
                            {stabilityPoolType === "collateral" ? (
                              <>
                                <span className="font-semibold">
                                  Collateral stability pool
                                </span>
                                {" "}
                                converts anchor tokens to{" "}
                                <span className="font-semibold">
                                  market collateral
                                </span>
                                {" "}
                                at market rates when the market reaches its
                                minimum collateral ratio.
                              </>
                            ) : (
                              <>
                                <span className="font-semibold">
                                  Sail stability pool
                                </span>
                                {" "}
                                converts anchor tokens to{" "}
                                <span className="font-semibold">
                                  Sail tokens
                                </span>
                                {" "}
                                at market rates when the market reaches its
                                minimum collateral ratio.
                              </>
                            )}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* Stability Pool Type Selector - Only for Deposit */}
                {activeTab === "deposit" && (
                  <div className="space-y-2 pt-2 border-t border-[#1E4775]/10">
                    <div className="flex items-center gap-3">
                      <span className="text-xs text-[#1E4775]/70">
                        Pool type:
                      </span>
                      <div className="flex items-center rounded-md overflow-hidden bg-[#17395F]/10 p-1">
                        <button
                          type="button"
                          onClick={() => setStabilityPoolType("collateral")}
                          disabled={isProcessing}
                          className={`px-3 py-1.5 text-xs font-medium transition-all ${
                            stabilityPoolType === "collateral"
                              ? "bg-[#1E4775] text-white shadow-sm"
                              : "text-[#1E4775]/70 hover:text-[#1E4775]"
                          } disabled:opacity-50 disabled:cursor-not-allowed`}
                        >
                          Collateral
                        </button>
                        <button
                          type="button"
                          onClick={() => setStabilityPoolType("sail")}
                          disabled={isProcessing}
                          className={`px-3 py-1.5 text-xs font-medium transition-all ${
                            stabilityPoolType === "sail"
                              ? "bg-[#1E4775] text-white shadow-sm"
                              : "text-[#1E4775]/70 hover:text-[#1E4775]"
                          } disabled:opacity-50 disabled:cursor-not-allowed`}
                        >
                          Sail
                        </button>
                      </div>
                    </div>

                    {/* APR Display */}
                    <div className="p-2 bg-[rgb(var(--surface-selected-rgb))]/20 border border-[rgb(var(--surface-selected-border-rgb))]/30">
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-[#1E4775]/70">
                          Pool APR:
                        </span>
                        <span className="text-sm font-bold text-[#1E4775]">
                          {stabilityPoolAddress
                            ? advancedStabilityPoolAprReadsEnabled &&
                              !advancedStabilityPoolAprReads
                              ? "Loading..."
                              : formatAPR(stabilityPoolAPR)
                            : "-"}
                        </span>
                      </div>
                    </div>

                    {/* Explainer */}
                    <div className="p-2 rounded-md bg-[#17395F]/5 border border-[#17395F]/20">
                      <p className="text-xs text-[#1E4775]/80 leading-relaxed">
                        {stabilityPoolType === "collateral" ? (
                          <>
                            <span className="font-semibold">
                              Collateral stability pool
                            </span>
                            {" "}
                            converts anchor tokens to{" "}
                            <span className="font-semibold">
                              market collateral
                            </span>
                            {" "}
                            at market rates when the market reaches its minimum
                            collateral ratio.
                          </>
                        ) : (
                          <>
                            <span className="font-semibold">
                              Sail stability pool
                            </span>
                            {" "}
                            converts anchor tokens to{" "}
                            <span className="font-semibold">Sail tokens</span>
                            {" "}
                            at market rates when the market reaches its minimum
                            collateral ratio.
                          </>
                        )}
                      </p>
                    </div>
                  </div>
                )}

                {/* Current Deposit & Ledger Marks Info - Only for Deposit Tab */}
                {activeTab === "deposit" && (
                  <div className="space-y-3">
                    {currentDeposit > 0n && (
                      <div className="p-2 bg-[#17395F]/10 border border-[#17395F]/20">
                        <div className="flex justify-between items-center mb-1">
                          <span className="text-xs text-[#1E4775]/70">
                            Current Deposit:
                          </span>
                          <span className="text-sm font-semibold text-[#1E4775]">
                            {formatEther(currentDeposit)} {peggedTokenSymbol}
                          </span>
                        </div>
                        {currentDepositUSD > 0 && (
                          <div className="flex justify-between items-center">
                            <span className="text-xs text-[#1E4775]/70">
                              Ledger marks per day:
                            </span>
                            <span className="text-sm font-bold text-[#1E4775]">
                              {currentLedgerMarksPerDay.toFixed(2)} ledger
                              marks/day
                            </span>
                          </div>
                        )}
                      </div>
                    )}

                    {/* Transaction Preview - Always visible */}
                    <div className="p-2 bg-[rgb(var(--surface-selected-rgb))]/30 border border-[rgb(var(--surface-selected-border-rgb))]/50">
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-xs text-[#1E4775]/70">
                          {amount &&
                          parseFloat(amount) > 0 &&
                          expectedMintOutput
                            ? "After deposit:"
                            : "Current balance:"}
                        </span>
                        <span className="text-sm font-semibold text-[#1E4775]">
                          {amount &&
                          parseFloat(amount) > 0 &&
                          expectedMintOutput
                            ? `${formatEther(
                                currentDeposit + expectedMintOutput
                              )} ${peggedTokenSymbol}`
                            : `${formatEther(
                                currentDeposit
                              )} ${peggedTokenSymbol}`}
                        </span>
                      </div>
                    </div>
                  </div>
                )}

                {/* Error - right column only for deposit; withdraw shows error beneath overview in main content */}
                {activeTab !== "withdraw" && error && (
                  <ErrorBanner message={error} />
                )}

                {txHash && (
                  <div className="text-xs text-center text-[#1E4775]/70">
                    Tx:{" "}
                    <a
                      href={`https://etherscan.io/tx/${txHash}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline hover:text-[#1E4775]"
                    >
                      {txHash.slice(0, 10)}...{txHash.slice(-8)}
                    </a>
                  </div>
                )}

                {step === "success" && (
                  <div className="p-3 bg-[rgb(var(--surface-selected-rgb))]/20 border border-[rgb(var(--surface-selected-border-rgb))]/30 text-[#1E4775] text-sm text-center">
                    ✅{" "}
                    {activeTab === "deposit"
                      ? "Mint"
                      : activeTab === "withdraw"
                      ? "Withdraw"
                      : "Redeem"}
                    {" "}
                    successful!
                  </div>
                )}
              </>
            )}

          {step !== "success" && !simpleMode && (
            <div className="flex gap-3 p-4 border-t border-[#1E4775]/20">
              {isProcessing ? (
                <>
                  <button
                    onClick={handleCancel}
                    className="flex-1 py-2 px-4 bg-white/85 backdrop-blur-sm text-[#1E4775] border-2 border-[#1E4775]/30 font-medium transition-colors hover:bg-[#1E4775]/5"
                  >
                    Cancel
                  </button>
                  <button
                    disabled
                    className="flex-1 py-2 px-4 font-medium cursor-not-allowed bg-[#FF8A7A]/50 text-white"
                  >
                    {getButtonText()}
                  </button>
                </>
              ) : step === "error" ? (
                <>
                  <button
                    onClick={handleCancel}
                    className="flex-1 py-2 px-4 bg-white/85 backdrop-blur-sm text-[#1E4775] border-2 border-[#1E4775]/30 font-medium transition-colors hover:bg-[#1E4775]/5"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleAction}
                    className="flex-1 py-2 px-4 font-medium transition-colors bg-[#FF8A7A] hover:bg-[#FF6B5A] text-white"
                  >
                    {getButtonText()}
                  </button>
                </>
              ) : (
                <>
                  <button
                    onClick={
                      step === "input"
                        ? handleCancel
                        : handleBackToWithdrawInput
                    }
                    className="flex-1 py-2 px-4 bg-white/85 backdrop-blur-sm text-[#1E4775] border-2 border-[#1E4775]/30 font-medium transition-colors hover:bg-[#1E4775]/5"
                  >
                    {step === "input" ? "Cancel" : "Back"}
                  </button>
                  <button
                    onClick={handleAction}
                    disabled={isButtonDisabled()}
                    className="flex-1 py-2 px-4 font-medium transition-colors disabled:bg-gray-300 disabled:text-gray-500 disabled:cursor-not-allowed bg-[#FF8A7A] hover:bg-[#FF6B5A] text-white"
                  >
                    {getButtonText()}
                  </button>
                </>
              )}
            </div>
          )}
        </DepositModalShell>
      )}
    </>
  );
}
