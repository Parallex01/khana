import ServingCloche from
  "@/components/illustrations/ServingCloche";

import TakeawayBag from
  "@/components/illustrations/TakeawayBag";

import DeliveryScooter from
  "@/components/illustrations/DeliveryScooter";

import AnimatedSteam from
  "@/components/illustrations/AnimatedSteam";

import ContinuousLine from
  "@/components/illustrations/ContinuousLine";

export default function KitchenToDoor() {
  return (
    <div
      className="kitchen-to-door"
      data-kitchen-journey
      aria-hidden="true"
    >
      <ContinuousLine
        className="kitchen-journey-line"
      />

      <div
        className="kitchen-journey-cloche"
        data-draw-cloche
      >
        <ServingCloche />
      </div>

      <div
        className="kitchen-journey-bag"
        data-draw-bag
      >
        <AnimatedSteam
          className="kitchen-bag-steam"
        />

        <TakeawayBag />
      </div>

      <div className="kitchen-scooter-track">
        <div
          className="kitchen-journey-scooter"
          data-moving-scooter
        >
          <DeliveryScooter />
        </div>
      </div>
    </div>
  );
}