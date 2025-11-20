import { newMockEvent } from "matchstick-as"
import { ethereum, Address, BigInt, Bytes } from "@graphprotocol/graph-ts"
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
  Transfer
} from "../generated/CreatorCoin/CreatorCoin"

export function createApprovalEvent(
  owner: Address,
  spender: Address,
  value: BigInt
): Approval {
  let approvalEvent = changetype<Approval>(newMockEvent())

  approvalEvent.parameters = new Array()

  approvalEvent.parameters.push(
    new ethereum.EventParam("owner", ethereum.Value.fromAddress(owner))
  )
  approvalEvent.parameters.push(
    new ethereum.EventParam("spender", ethereum.Value.fromAddress(spender))
  )
  approvalEvent.parameters.push(
    new ethereum.EventParam("value", ethereum.Value.fromUnsignedBigInt(value))
  )

  return approvalEvent
}

export function createCoinBuyEvent(
  buyer: Address,
  recipient: Address,
  tradeReferrer: Address,
  coinsPurchased: BigInt,
  currency: Address,
  amountFee: BigInt,
  amountSold: BigInt
): CoinBuy {
  let coinBuyEvent = changetype<CoinBuy>(newMockEvent())

  coinBuyEvent.parameters = new Array()

  coinBuyEvent.parameters.push(
    new ethereum.EventParam("buyer", ethereum.Value.fromAddress(buyer))
  )
  coinBuyEvent.parameters.push(
    new ethereum.EventParam("recipient", ethereum.Value.fromAddress(recipient))
  )
  coinBuyEvent.parameters.push(
    new ethereum.EventParam(
      "tradeReferrer",
      ethereum.Value.fromAddress(tradeReferrer)
    )
  )
  coinBuyEvent.parameters.push(
    new ethereum.EventParam(
      "coinsPurchased",
      ethereum.Value.fromUnsignedBigInt(coinsPurchased)
    )
  )
  coinBuyEvent.parameters.push(
    new ethereum.EventParam("currency", ethereum.Value.fromAddress(currency))
  )
  coinBuyEvent.parameters.push(
    new ethereum.EventParam(
      "amountFee",
      ethereum.Value.fromUnsignedBigInt(amountFee)
    )
  )
  coinBuyEvent.parameters.push(
    new ethereum.EventParam(
      "amountSold",
      ethereum.Value.fromUnsignedBigInt(amountSold)
    )
  )

  return coinBuyEvent
}

export function createCoinMarketRewardsEvent(
  payoutRecipient: Address,
  platformReferrer: Address,
  protocolRewardRecipient: Address,
  currency: Address,
  marketRewards: ethereum.Tuple
): CoinMarketRewards {
  let coinMarketRewardsEvent = changetype<CoinMarketRewards>(newMockEvent())

  coinMarketRewardsEvent.parameters = new Array()

  coinMarketRewardsEvent.parameters.push(
    new ethereum.EventParam(
      "payoutRecipient",
      ethereum.Value.fromAddress(payoutRecipient)
    )
  )
  coinMarketRewardsEvent.parameters.push(
    new ethereum.EventParam(
      "platformReferrer",
      ethereum.Value.fromAddress(platformReferrer)
    )
  )
  coinMarketRewardsEvent.parameters.push(
    new ethereum.EventParam(
      "protocolRewardRecipient",
      ethereum.Value.fromAddress(protocolRewardRecipient)
    )
  )
  coinMarketRewardsEvent.parameters.push(
    new ethereum.EventParam("currency", ethereum.Value.fromAddress(currency))
  )
  coinMarketRewardsEvent.parameters.push(
    new ethereum.EventParam(
      "marketRewards",
      ethereum.Value.fromTuple(marketRewards)
    )
  )

  return coinMarketRewardsEvent
}

export function createCoinPayoutRecipientUpdatedEvent(
  caller: Address,
  prevRecipient: Address,
  newRecipient: Address
): CoinPayoutRecipientUpdated {
  let coinPayoutRecipientUpdatedEvent =
    changetype<CoinPayoutRecipientUpdated>(newMockEvent())

  coinPayoutRecipientUpdatedEvent.parameters = new Array()

  coinPayoutRecipientUpdatedEvent.parameters.push(
    new ethereum.EventParam("caller", ethereum.Value.fromAddress(caller))
  )
  coinPayoutRecipientUpdatedEvent.parameters.push(
    new ethereum.EventParam(
      "prevRecipient",
      ethereum.Value.fromAddress(prevRecipient)
    )
  )
  coinPayoutRecipientUpdatedEvent.parameters.push(
    new ethereum.EventParam(
      "newRecipient",
      ethereum.Value.fromAddress(newRecipient)
    )
  )

  return coinPayoutRecipientUpdatedEvent
}

export function createCoinSellEvent(
  seller: Address,
  recipient: Address,
  tradeReferrer: Address,
  coinsSold: BigInt,
  currency: Address,
  amountFee: BigInt,
  amountPurchased: BigInt
): CoinSell {
  let coinSellEvent = changetype<CoinSell>(newMockEvent())

  coinSellEvent.parameters = new Array()

  coinSellEvent.parameters.push(
    new ethereum.EventParam("seller", ethereum.Value.fromAddress(seller))
  )
  coinSellEvent.parameters.push(
    new ethereum.EventParam("recipient", ethereum.Value.fromAddress(recipient))
  )
  coinSellEvent.parameters.push(
    new ethereum.EventParam(
      "tradeReferrer",
      ethereum.Value.fromAddress(tradeReferrer)
    )
  )
  coinSellEvent.parameters.push(
    new ethereum.EventParam(
      "coinsSold",
      ethereum.Value.fromUnsignedBigInt(coinsSold)
    )
  )
  coinSellEvent.parameters.push(
    new ethereum.EventParam("currency", ethereum.Value.fromAddress(currency))
  )
  coinSellEvent.parameters.push(
    new ethereum.EventParam(
      "amountFee",
      ethereum.Value.fromUnsignedBigInt(amountFee)
    )
  )
  coinSellEvent.parameters.push(
    new ethereum.EventParam(
      "amountPurchased",
      ethereum.Value.fromUnsignedBigInt(amountPurchased)
    )
  )

  return coinSellEvent
}

export function createCoinTradeRewardsEvent(
  payoutRecipient: Address,
  platformReferrer: Address,
  tradeReferrer: Address,
  protocolRewardRecipient: Address,
  creatorReward: BigInt,
  platformReferrerReward: BigInt,
  traderReferrerReward: BigInt,
  protocolReward: BigInt,
  currency: Address
): CoinTradeRewards {
  let coinTradeRewardsEvent = changetype<CoinTradeRewards>(newMockEvent())

  coinTradeRewardsEvent.parameters = new Array()

  coinTradeRewardsEvent.parameters.push(
    new ethereum.EventParam(
      "payoutRecipient",
      ethereum.Value.fromAddress(payoutRecipient)
    )
  )
  coinTradeRewardsEvent.parameters.push(
    new ethereum.EventParam(
      "platformReferrer",
      ethereum.Value.fromAddress(platformReferrer)
    )
  )
  coinTradeRewardsEvent.parameters.push(
    new ethereum.EventParam(
      "tradeReferrer",
      ethereum.Value.fromAddress(tradeReferrer)
    )
  )
  coinTradeRewardsEvent.parameters.push(
    new ethereum.EventParam(
      "protocolRewardRecipient",
      ethereum.Value.fromAddress(protocolRewardRecipient)
    )
  )
  coinTradeRewardsEvent.parameters.push(
    new ethereum.EventParam(
      "creatorReward",
      ethereum.Value.fromUnsignedBigInt(creatorReward)
    )
  )
  coinTradeRewardsEvent.parameters.push(
    new ethereum.EventParam(
      "platformReferrerReward",
      ethereum.Value.fromUnsignedBigInt(platformReferrerReward)
    )
  )
  coinTradeRewardsEvent.parameters.push(
    new ethereum.EventParam(
      "traderReferrerReward",
      ethereum.Value.fromUnsignedBigInt(traderReferrerReward)
    )
  )
  coinTradeRewardsEvent.parameters.push(
    new ethereum.EventParam(
      "protocolReward",
      ethereum.Value.fromUnsignedBigInt(protocolReward)
    )
  )
  coinTradeRewardsEvent.parameters.push(
    new ethereum.EventParam("currency", ethereum.Value.fromAddress(currency))
  )

  return coinTradeRewardsEvent
}

export function createCoinTransferEvent(
  sender: Address,
  recipient: Address,
  amount: BigInt,
  senderBalance: BigInt,
  recipientBalance: BigInt
): CoinTransfer {
  let coinTransferEvent = changetype<CoinTransfer>(newMockEvent())

  coinTransferEvent.parameters = new Array()

  coinTransferEvent.parameters.push(
    new ethereum.EventParam("sender", ethereum.Value.fromAddress(sender))
  )
  coinTransferEvent.parameters.push(
    new ethereum.EventParam("recipient", ethereum.Value.fromAddress(recipient))
  )
  coinTransferEvent.parameters.push(
    new ethereum.EventParam("amount", ethereum.Value.fromUnsignedBigInt(amount))
  )
  coinTransferEvent.parameters.push(
    new ethereum.EventParam(
      "senderBalance",
      ethereum.Value.fromUnsignedBigInt(senderBalance)
    )
  )
  coinTransferEvent.parameters.push(
    new ethereum.EventParam(
      "recipientBalance",
      ethereum.Value.fromUnsignedBigInt(recipientBalance)
    )
  )

  return coinTransferEvent
}

export function createContractMetadataUpdatedEvent(
  caller: Address,
  newURI: string,
  name: string
): ContractMetadataUpdated {
  let contractMetadataUpdatedEvent =
    changetype<ContractMetadataUpdated>(newMockEvent())

  contractMetadataUpdatedEvent.parameters = new Array()

  contractMetadataUpdatedEvent.parameters.push(
    new ethereum.EventParam("caller", ethereum.Value.fromAddress(caller))
  )
  contractMetadataUpdatedEvent.parameters.push(
    new ethereum.EventParam("newURI", ethereum.Value.fromString(newURI))
  )
  contractMetadataUpdatedEvent.parameters.push(
    new ethereum.EventParam("name", ethereum.Value.fromString(name))
  )

  return contractMetadataUpdatedEvent
}

export function createContractURIUpdatedEvent(): ContractURIUpdated {
  let contractUriUpdatedEvent = changetype<ContractURIUpdated>(newMockEvent())

  contractUriUpdatedEvent.parameters = new Array()

  return contractUriUpdatedEvent
}

export function createCreatorVestingClaimedEvent(
  recipient: Address,
  claimAmount: BigInt,
  totalClaimed: BigInt,
  vestingStartTime: BigInt,
  vestingEndTime: BigInt
): CreatorVestingClaimed {
  let creatorVestingClaimedEvent =
    changetype<CreatorVestingClaimed>(newMockEvent())

  creatorVestingClaimedEvent.parameters = new Array()

  creatorVestingClaimedEvent.parameters.push(
    new ethereum.EventParam("recipient", ethereum.Value.fromAddress(recipient))
  )
  creatorVestingClaimedEvent.parameters.push(
    new ethereum.EventParam(
      "claimAmount",
      ethereum.Value.fromUnsignedBigInt(claimAmount)
    )
  )
  creatorVestingClaimedEvent.parameters.push(
    new ethereum.EventParam(
      "totalClaimed",
      ethereum.Value.fromUnsignedBigInt(totalClaimed)
    )
  )
  creatorVestingClaimedEvent.parameters.push(
    new ethereum.EventParam(
      "vestingStartTime",
      ethereum.Value.fromUnsignedBigInt(vestingStartTime)
    )
  )
  creatorVestingClaimedEvent.parameters.push(
    new ethereum.EventParam(
      "vestingEndTime",
      ethereum.Value.fromUnsignedBigInt(vestingEndTime)
    )
  )

  return creatorVestingClaimedEvent
}

export function createEIP712DomainChangedEvent(): EIP712DomainChanged {
  let eip712DomainChangedEvent = changetype<EIP712DomainChanged>(newMockEvent())

  eip712DomainChangedEvent.parameters = new Array()

  return eip712DomainChangedEvent
}

export function createInitializedEvent(version: BigInt): Initialized {
  let initializedEvent = changetype<Initialized>(newMockEvent())

  initializedEvent.parameters = new Array()

  initializedEvent.parameters.push(
    new ethereum.EventParam(
      "version",
      ethereum.Value.fromUnsignedBigInt(version)
    )
  )

  return initializedEvent
}

export function createLiquidityMigratedEvent(
  fromPoolKey: ethereum.Tuple,
  fromPoolKeyHash: Bytes,
  toPoolKey: ethereum.Tuple,
  toPoolKeyHash: Bytes
): LiquidityMigrated {
  let liquidityMigratedEvent = changetype<LiquidityMigrated>(newMockEvent())

  liquidityMigratedEvent.parameters = new Array()

  liquidityMigratedEvent.parameters.push(
    new ethereum.EventParam(
      "fromPoolKey",
      ethereum.Value.fromTuple(fromPoolKey)
    )
  )
  liquidityMigratedEvent.parameters.push(
    new ethereum.EventParam(
      "fromPoolKeyHash",
      ethereum.Value.fromFixedBytes(fromPoolKeyHash)
    )
  )
  liquidityMigratedEvent.parameters.push(
    new ethereum.EventParam("toPoolKey", ethereum.Value.fromTuple(toPoolKey))
  )
  liquidityMigratedEvent.parameters.push(
    new ethereum.EventParam(
      "toPoolKeyHash",
      ethereum.Value.fromFixedBytes(toPoolKeyHash)
    )
  )

  return liquidityMigratedEvent
}

export function createNameAndSymbolUpdatedEvent(
  caller: Address,
  newName: string,
  newSymbol: string
): NameAndSymbolUpdated {
  let nameAndSymbolUpdatedEvent =
    changetype<NameAndSymbolUpdated>(newMockEvent())

  nameAndSymbolUpdatedEvent.parameters = new Array()

  nameAndSymbolUpdatedEvent.parameters.push(
    new ethereum.EventParam("caller", ethereum.Value.fromAddress(caller))
  )
  nameAndSymbolUpdatedEvent.parameters.push(
    new ethereum.EventParam("newName", ethereum.Value.fromString(newName))
  )
  nameAndSymbolUpdatedEvent.parameters.push(
    new ethereum.EventParam("newSymbol", ethereum.Value.fromString(newSymbol))
  )

  return nameAndSymbolUpdatedEvent
}

export function createOwnerUpdatedEvent(
  caller: Address,
  prevOwner: Address,
  newOwner: Address
): OwnerUpdated {
  let ownerUpdatedEvent = changetype<OwnerUpdated>(newMockEvent())

  ownerUpdatedEvent.parameters = new Array()

  ownerUpdatedEvent.parameters.push(
    new ethereum.EventParam("caller", ethereum.Value.fromAddress(caller))
  )
  ownerUpdatedEvent.parameters.push(
    new ethereum.EventParam("prevOwner", ethereum.Value.fromAddress(prevOwner))
  )
  ownerUpdatedEvent.parameters.push(
    new ethereum.EventParam("newOwner", ethereum.Value.fromAddress(newOwner))
  )

  return ownerUpdatedEvent
}

export function createTransferEvent(
  from: Address,
  to: Address,
  value: BigInt
): Transfer {
  let transferEvent = changetype<Transfer>(newMockEvent())

  transferEvent.parameters = new Array()

  transferEvent.parameters.push(
    new ethereum.EventParam("from", ethereum.Value.fromAddress(from))
  )
  transferEvent.parameters.push(
    new ethereum.EventParam("to", ethereum.Value.fromAddress(to))
  )
  transferEvent.parameters.push(
    new ethereum.EventParam("value", ethereum.Value.fromUnsignedBigInt(value))
  )

  return transferEvent
}
