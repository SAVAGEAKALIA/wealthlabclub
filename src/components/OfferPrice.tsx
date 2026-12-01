import { STANDALONE_PRICES, TRIFECTA_DISCOUNT, TRIFECTA_PRICES } from "../offers";

export default function OfferPrice({ compact = false }: { compact?: boolean }) {
  return (
    <div className={compact ? "offer-price offer-price--compact" : "offer-price"}>
      {compact ? (
        <p className="offer-current">
          {TRIFECTA_PRICES.NGN.current} <small>or</small> {TRIFECTA_PRICES.USD.current} <small>USD</small>
        </p>
      ) : (
        <dl className="offer-price-pairs">
          {Object.entries(TRIFECTA_PRICES).map(([currency, { regular, current }]) => (
            <div key={currency}>
              <dt className="sr-only">{currency}</dt>
              <dd>
                <s><span className="sr-only">Regular price </span>{regular}</s>
                <strong>
                  <span className="sr-only">Offer price </span>{current}
                  {currency === "USD" && <small>USD</small>}
                </strong>
              </dd>
            </div>
          ))}
        </dl>
      )}
      <span className="offer-discount">{TRIFECTA_DISCOUNT}</span>
    </div>
  );
}

export function StandalonePrice() {
  return (
    <span className="standalone-price">
      {STANDALONE_PRICES.NGN} <small>or</small> {STANDALONE_PRICES.USD} <small>USD</small>
    </span>
  );
}
