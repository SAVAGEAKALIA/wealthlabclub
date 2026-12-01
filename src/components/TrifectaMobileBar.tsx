import EnrolLink from "./EnrolLink";
import OfferPrice from "./OfferPrice";
import { TRIFECTA_NAME } from "../offers";

export default function TrifectaMobileBar() {
  return (
    <aside className="trifecta-mobile-bar" aria-label={TRIFECTA_NAME + " offer"}>
      <div className="store-wrap trifecta-mobile-bar-inner">
        <OfferPrice compact />
        <EnrolLink offerName={TRIFECTA_NAME} compact />
      </div>
    </aside>
  );
}
