import { BigInt } from "@graphprotocol/graph-ts";
import {
  Approval as ApprovalEvent,
  CoinBuy as CoinBuyEvent,
  CoinMarketRewards as CoinMarketRewardsEvent,
  CoinPayoutRecipientUpdated as CoinPayoutRecipientUpdatedEvent,
  CoinSell as CoinSellEvent,
  CoinTradeRewards as CoinTradeRewardsEvent,
  CoinTransfer as CoinTransferEvent,
  ContractMetadataUpdated as ContractMetadataUpdatedEvent,
  ContractURIUpdated as ContractURIUpdatedEvent,
  CreatorVestingClaimed as CreatorVestingClaimedEvent,
  EIP712DomainChanged as EIP712DomainChangedEvent,
  Initialized as InitializedEvent,
  LiquidityMigrated as LiquidityMigratedEvent,
  NameAndSymbolUpdated as NameAndSymbolUpdatedEvent,
  OwnerUpdated as OwnerUpdatedEvent,
  Transfer as TransferEvent,
} from "../generated/CreatorCoin/CreatorCoin";
import {
  Approval,
  CoinBuy,
  CoinMarketRewards,
  CoinPayoutRecipientUpdated,
  CoinSell,
  CoinTradeRewards,
  CoinTransfer,
  ContractMetadataUpdated,
  ContractURIUpdated,
  CreatorVestingClaimed,
  EIP712DomainChanged,
  Initialized,
  LiquidityMigrated,
  NameAndSymbolUpdated,
  OwnerUpdated,
  Transfer,
  Owner,
  UserDateBalance,
} from "../generated/schema";

export function handleApproval(event: ApprovalEvent): void {
  let entity = new Approval(
    event.transaction.hash.concatI32(event.logIndex.toI32())
  );
  entity.owner = event.params.owner;
  entity.spender = event.params.spender;
  entity.value = event.params.value;

  entity.blockNumber = event.block.number;
  entity.blockTimestamp = event.block.timestamp;
  entity.transactionHash = event.transaction.hash;

  entity.save();
}

export function handleCoinBuy(event: CoinBuyEvent): void {
  let entity = new CoinBuy(
    event.transaction.hash.concatI32(event.logIndex.toI32())
  );
  entity.buyer = event.params.buyer;
  entity.recipient = event.params.recipient;
  entity.tradeReferrer = event.params.tradeReferrer;
  entity.coinsPurchased = event.params.coinsPurchased;
  entity.currency = event.params.currency;
  entity.amountFee = event.params.amountFee;
  entity.amountSold = event.params.amountSold;

  entity.blockNumber = event.block.number;
  entity.blockTimestamp = event.block.timestamp;
  entity.transactionHash = event.transaction.hash;

  entity.save();
}

export function handleCoinMarketRewards(event: CoinMarketRewardsEvent): void {
  let entity = new CoinMarketRewards(
    event.transaction.hash.concatI32(event.logIndex.toI32())
  );
  entity.payoutRecipient = event.params.payoutRecipient;
  entity.platformReferrer = event.params.platformReferrer;
  entity.protocolRewardRecipient = event.params.protocolRewardRecipient;
  entity.currency = event.params.currency;
  entity.marketRewards_totalAmountCurrency =
    event.params.marketRewards.totalAmountCurrency;
  entity.marketRewards_totalAmountCoin =
    event.params.marketRewards.totalAmountCoin;
  entity.marketRewards_creatorPayoutAmountCurrency =
    event.params.marketRewards.creatorPayoutAmountCurrency;
  entity.marketRewards_creatorPayoutAmountCoin =
    event.params.marketRewards.creatorPayoutAmountCoin;
  entity.marketRewards_platformReferrerAmountCurrency =
    event.params.marketRewards.platformReferrerAmountCurrency;
  entity.marketRewards_platformReferrerAmountCoin =
    event.params.marketRewards.platformReferrerAmountCoin;
  entity.marketRewards_protocolAmountCurrency =
    event.params.marketRewards.protocolAmountCurrency;
  entity.marketRewards_protocolAmountCoin =
    event.params.marketRewards.protocolAmountCoin;

  entity.blockNumber = event.block.number;
  entity.blockTimestamp = event.block.timestamp;
  entity.transactionHash = event.transaction.hash;

  entity.save();
}

export function handleCoinPayoutRecipientUpdated(
  event: CoinPayoutRecipientUpdatedEvent
): void {
  let entity = new CoinPayoutRecipientUpdated(
    event.transaction.hash.concatI32(event.logIndex.toI32())
  );
  entity.caller = event.params.caller;
  entity.prevRecipient = event.params.prevRecipient;
  entity.newRecipient = event.params.newRecipient;

  entity.blockNumber = event.block.number;
  entity.blockTimestamp = event.block.timestamp;
  entity.transactionHash = event.transaction.hash;

  entity.save();
}

export function handleCoinSell(event: CoinSellEvent): void {
  let entity = new CoinSell(
    event.transaction.hash.concatI32(event.logIndex.toI32())
  );
  entity.seller = event.params.seller;
  entity.recipient = event.params.recipient;
  entity.tradeReferrer = event.params.tradeReferrer;
  entity.coinsSold = event.params.coinsSold;
  entity.currency = event.params.currency;
  entity.amountFee = event.params.amountFee;
  entity.amountPurchased = event.params.amountPurchased;

  entity.blockNumber = event.block.number;
  entity.blockTimestamp = event.block.timestamp;
  entity.transactionHash = event.transaction.hash;

  entity.save();
}

export function handleCoinTradeRewards(event: CoinTradeRewardsEvent): void {
  let entity = new CoinTradeRewards(
    event.transaction.hash.concatI32(event.logIndex.toI32())
  );
  entity.payoutRecipient = event.params.payoutRecipient;
  entity.platformReferrer = event.params.platformReferrer;
  entity.tradeReferrer = event.params.tradeReferrer;
  entity.protocolRewardRecipient = event.params.protocolRewardRecipient;
  entity.creatorReward = event.params.creatorReward;
  entity.platformReferrerReward = event.params.platformReferrerReward;
  entity.traderReferrerReward = event.params.traderReferrerReward;
  entity.protocolReward = event.params.protocolReward;
  entity.currency = event.params.currency;

  entity.blockNumber = event.block.number;
  entity.blockTimestamp = event.block.timestamp;
  entity.transactionHash = event.transaction.hash;

  entity.save();
}

export function handleCoinTransfer(event: CoinTransferEvent): void {
  let entity = new CoinTransfer(
    event.transaction.hash.concatI32(event.logIndex.toI32())
  );
  entity.sender = event.params.sender;
  entity.recipient = event.params.recipient;
  entity.amount = event.params.amount;
  entity.senderBalance = event.params.senderBalance;
  entity.recipientBalance = event.params.recipientBalance;

  entity.blockNumber = event.block.number;
  entity.blockTimestamp = event.block.timestamp;
  entity.transactionHash = event.transaction.hash;

  entity.save();
}

export function handleContractMetadataUpdated(
  event: ContractMetadataUpdatedEvent
): void {
  let entity = new ContractMetadataUpdated(
    event.transaction.hash.concatI32(event.logIndex.toI32())
  );
  entity.caller = event.params.caller;
  entity.newURI = event.params.newURI;
  entity.name = event.params.name;

  entity.blockNumber = event.block.number;
  entity.blockTimestamp = event.block.timestamp;
  entity.transactionHash = event.transaction.hash;

  entity.save();
}

export function handleContractURIUpdated(event: ContractURIUpdatedEvent): void {
  let entity = new ContractURIUpdated(
    event.transaction.hash.concatI32(event.logIndex.toI32())
  );

  entity.blockNumber = event.block.number;
  entity.blockTimestamp = event.block.timestamp;
  entity.transactionHash = event.transaction.hash;

  entity.save();
}

export function handleCreatorVestingClaimed(
  event: CreatorVestingClaimedEvent
): void {
  let entity = new CreatorVestingClaimed(
    event.transaction.hash.concatI32(event.logIndex.toI32())
  );
  entity.recipient = event.params.recipient;
  entity.claimAmount = event.params.claimAmount;
  entity.totalClaimed = event.params.totalClaimed;
  entity.vestingStartTime = event.params.vestingStartTime;
  entity.vestingEndTime = event.params.vestingEndTime;

  entity.blockNumber = event.block.number;
  entity.blockTimestamp = event.block.timestamp;
  entity.transactionHash = event.transaction.hash;

  entity.save();
}

export function handleEIP712DomainChanged(
  event: EIP712DomainChangedEvent
): void {
  let entity = new EIP712DomainChanged(
    event.transaction.hash.concatI32(event.logIndex.toI32())
  );

  entity.blockNumber = event.block.number;
  entity.blockTimestamp = event.block.timestamp;
  entity.transactionHash = event.transaction.hash;

  entity.save();
}

export function handleInitialized(event: InitializedEvent): void {
  let entity = new Initialized(
    event.transaction.hash.concatI32(event.logIndex.toI32())
  );
  entity.version = event.params.version;

  entity.blockNumber = event.block.number;
  entity.blockTimestamp = event.block.timestamp;
  entity.transactionHash = event.transaction.hash;

  entity.save();
}

export function handleLiquidityMigrated(event: LiquidityMigratedEvent): void {
  let entity = new LiquidityMigrated(
    event.transaction.hash.concatI32(event.logIndex.toI32())
  );
  entity.fromPoolKey_currency0 = event.params.fromPoolKey.currency0;
  entity.fromPoolKey_currency1 = event.params.fromPoolKey.currency1;
  entity.fromPoolKey_fee = event.params.fromPoolKey.fee;
  entity.fromPoolKey_tickSpacing = event.params.fromPoolKey.tickSpacing;
  entity.fromPoolKey_hooks = event.params.fromPoolKey.hooks;
  entity.fromPoolKeyHash = event.params.fromPoolKeyHash;
  entity.toPoolKey_currency0 = event.params.toPoolKey.currency0;
  entity.toPoolKey_currency1 = event.params.toPoolKey.currency1;
  entity.toPoolKey_fee = event.params.toPoolKey.fee;
  entity.toPoolKey_tickSpacing = event.params.toPoolKey.tickSpacing;
  entity.toPoolKey_hooks = event.params.toPoolKey.hooks;
  entity.toPoolKeyHash = event.params.toPoolKeyHash;

  entity.blockNumber = event.block.number;
  entity.blockTimestamp = event.block.timestamp;
  entity.transactionHash = event.transaction.hash;

  entity.save();
}

export function handleNameAndSymbolUpdated(
  event: NameAndSymbolUpdatedEvent
): void {
  let entity = new NameAndSymbolUpdated(
    event.transaction.hash.concatI32(event.logIndex.toI32())
  );
  entity.caller = event.params.caller;
  entity.newName = event.params.newName;
  entity.newSymbol = event.params.newSymbol;

  entity.blockNumber = event.block.number;
  entity.blockTimestamp = event.block.timestamp;
  entity.transactionHash = event.transaction.hash;

  entity.save();
}

export function handleOwnerUpdated(event: OwnerUpdatedEvent): void {
  let entity = new OwnerUpdated(
    event.transaction.hash.concatI32(event.logIndex.toI32())
  );
  entity.caller = event.params.caller;
  entity.prevOwner = event.params.prevOwner;
  entity.newOwner = event.params.newOwner;

  entity.blockNumber = event.block.number;
  entity.blockTimestamp = event.block.timestamp;
  entity.transactionHash = event.transaction.hash;

  entity.save();
}

export function handleTransfer(event: TransferEvent): void {
  let entity = new Transfer(
    event.transaction.hash.concatI32(event.logIndex.toI32())
  );
  entity.from = event.params.from;
  entity.to = event.params.to;
  entity.value = event.params.value;

  entity.blockNumber = event.block.number;
  entity.blockTimestamp = event.block.timestamp;
  entity.transactionHash = event.transaction.hash;
  entity.save();

  let fromUser = Owner.load(event.params.from.toHex());
  if (!fromUser) {
    fromUser = new Owner(event.params.from.toHex());
    fromUser.address = event.params.from;
    fromUser.balance = BigInt.fromI32(0);
    fromUser.save();
  }

  let fromUserDateBalance = UserDateBalance.load(
    event.params.from.toHex() + "-" + event.block.timestamp.toString()
  );
  if (!fromUserDateBalance) {
    fromUserDateBalance = new UserDateBalance(
      event.params.from.toHex() + "-" + event.block.timestamp.toString()
    );
    fromUserDateBalance.user = fromUser.id;
    fromUserDateBalance.date = event.block.timestamp;
    fromUserDateBalance.oldBalance = fromUser.balance;
    fromUserDateBalance.currentBalance = BigInt.fromI32(0);
    fromUserDateBalance.save();
  }

  // Ensure the user has enough balance before transferring
  if (fromUser.balance.ge(event.params.value)) {
    const balance = fromUser.balance.minus(event.params.value);
    fromUser.balance = balance;
    fromUserDateBalance.currentBalance = balance;
  } else {
    const balance = BigInt.fromI32(0);
    fromUser.balance = balance;
    fromUserDateBalance.currentBalance = balance;
  }
  fromUser.save();
  fromUserDateBalance.save();

  let toUser = Owner.load(event.params.to.toHex());
  if (!toUser) {
    toUser = new Owner(event.params.to.toHex());
    toUser.address = event.params.to;
    toUser.balance = BigInt.fromI32(0);
    toUser.save();
  }

  let toUserDateBalance = UserDateBalance.load(
    event.params.to.toHex() + "-" + event.block.timestamp.toString()
  );
  if (!toUserDateBalance) {
    toUserDateBalance = new UserDateBalance(
      event.params.to.toHex() + "-" + event.block.timestamp.toString()
    );
    toUserDateBalance.user = toUser.id;
    toUserDateBalance.date = event.block.timestamp;
    toUserDateBalance.oldBalance = toUser.balance;
    toUserDateBalance.currentBalance = BigInt.fromI32(0);
    toUserDateBalance.save();
  }

  const balance = toUser.balance.plus(event.params.value);
  toUser.balance = balance;
  toUserDateBalance.currentBalance = balance;
  toUser.save();
  toUserDateBalance.save();
}
