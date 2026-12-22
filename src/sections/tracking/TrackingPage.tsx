"use client";

import {
  useState,
  useEffect,
  useSyncExternalStore,
} from "react";

import Link from "next/link";

import {
  Check,
  CookingPot,
  Bike,
  House,
  MapPin,
  Package,
  ArrowRight,
  RotateCcw,
  Play,
  X,
} from "lucide-react";

import { useOrderStore } from "@/store/order.store";
import { useCartStore } from "@/store/cart.store";

import DeliveryJourney from "./DeliveryJourney";
import styles from "./TrackingPage.module.css";

const steps = [
  {
    title: "Order received",
    icon: Check,
    description: "Your order has been recorded.",
  },
  {
    title: "Preparing",
    icon: CookingPot,
    description: "Your meal is being prepared.",
  },
  {
    title: "On the way",
    icon: Bike,
    description: "Your meal is out for delivery.",
  },
  {
    title: "Delivered",
    icon: House,
    description: "Your meal has arrived.",
  },
];

const statusMap = {
  received: 0,
  preparing: 1,
  "out-for-delivery": 2,
} as const;

const subscribe = () => () => {};

const formatPrice = (amount: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);

export default function TrackingPage() {
  const mounted = useSyncExternalStore(
    subscribe,
    () => true,
    () => false
  );

  const order = useOrderStore(
    (state) => state.order
  );

  const addItem = useCartStore(
    (state) => state.addItem
  );

  const [preview, setPreview] = useState(false);

  const [previewStage, setPreviewStage] =
    useState(0);

  const [isPlaying, setIsPlaying] =
    useState(false);

  const [replayKey, setReplayKey] =
    useState(0);

  const actualStage = order
    ? statusMap[order.status]
    : -1;

  const activeStage = preview
    ? previewStage
    : actualStage;

  const activeStatus =
    activeStage >= 0
      ? steps[activeStage]
      : null;

  /* ========================================
     AUTOMATIC DELIVERY PREVIEW
  ======================================== */

  useEffect(() => {
    if (!preview || !isPlaying) return;

    const preparingTimer = window.setTimeout(
      () => {
        setPreviewStage(1);
      },
      2000
    );

    const deliveryTimer = window.setTimeout(
      () => {
        setPreviewStage(2);
      },
      5000
    );

    const deliveredTimer = window.setTimeout(
      () => {
        setPreviewStage(3);
      },
      10000
    );

    const completeTimer = window.setTimeout(
      () => {
        setIsPlaying(false);
      },
      11700
    );

    return () => {
      window.clearTimeout(preparingTimer);
      window.clearTimeout(deliveryTimer);
      window.clearTimeout(deliveredTimer);
      window.clearTimeout(completeTimer);
    };
  }, [preview, isPlaying, replayKey]);

  function startPreview() {
    setPreviewStage(0);
    setPreview(true);
    setIsPlaying(true);

    setReplayKey(
      (current) => current + 1
    );
  }

  function closePreview() {
    setPreview(false);
    setIsPlaying(false);
    setPreviewStage(0);

    setReplayKey(
      (current) => current + 1
    );
  }

  function handleReorder() {
    if (!order) return;

    order.items.forEach((item) => {
      const { quantity, ...details } = item;

      addItem(details, quantity);
    });
  }

  if (!mounted) {
    return (
      <main className={styles.page}>
        <div className={styles.container}>
          <h1 className={styles.heading}>
            Track your order
          </h1>

          <p className={styles.loading}>
            Loading your order...
          </p>
        </div>
      </main>
    );
  }

  return (
    <main className={styles.page}>
      <div className={styles.container}>

        {/* PAGE HEADER */}

        <header className={styles.header}>
          <div>
            <h1 className={styles.heading}>
              Track your order
            </h1>

            <p className={styles.subtitle}>
              {order
                ? `Order ${order.id}`
                : "Your orders will appear here."}
            </p>
          </div>

          <Link
            href="/menu"
            className={styles.menuLink}
          >
            Browse menu
            <ArrowRight size={17} />
          </Link>
        </header>

        <div
          className={
            order
              ? styles.dashboard
              : styles.dashboardEmpty
          }
        >

          {/* TRACKING PANEL */}

          <section className={styles.tracker}>

            <div className={styles.trackerHeader}>
              <div>
                <h2 aria-live="polite">
                  {activeStatus
                    ? activeStatus.title
                    : "No orders yet"}
                </h2>

                <p>
                  {preview
                    ? "Delivery preview"
                    : order
                      ? activeStatus?.description
                      : "Place an order to get started."}
                </p>
              </div>

              <div className={styles.previewActions}>

                <button
                  type="button"
                  className={styles.previewButton}
                  onClick={startPreview}
                  disabled={isPlaying}
                >
                  {isPlaying ? (
                    <>
                      <span
                        className={styles.playingDot}
                      />
                      Playing preview
                    </>
                  ) : preview ? (
                    <>
                      <RotateCcw size={16} />
                      Replay delivery
                    </>
                  ) : (
                    <>
                      <Play size={16} />
                      Preview delivery
                    </>
                  )}
                </button>

                {preview && (
                  <button
                    type="button"
                    className={styles.closePreview}
                    onClick={closePreview}
                    aria-label="Close delivery preview"
                  >
                    <X size={18} />
                  </button>
                )}
              </div>
            </div>

            {/* ANIMATED DELIVERY SCENE */}

            <DeliveryJourney
              key={replayKey}
              stage={Math.max(activeStage, 0)}
              preview={preview}
            />

            {/* ALWAYS VISIBLE DELIVERY STAGES */}

            <div
              className={styles.timeline}
              style={{
                gridTemplateColumns:
                  "repeat(4, minmax(0, 1fr))",
              }}
            >
              {steps.map((step, index) => {
                const Icon = step.icon;

                const completed =
                  index < activeStage ||
                  (activeStage === 3 &&
                    !isPlaying);

                const current =
                  index === activeStage &&
                  !completed;

                return (
                  <div
                    key={step.title}
                    className={[
                      styles.timelineStep,

                      completed
                        ? styles.completed
                        : "",

                      current
                        ? styles.current
                        : "",
                    ].join(" ")}
                    aria-current={
                      current
                        ? "step"
                        : undefined
                    }
                  >
                    <div className={styles.stepIcon}>
                      {completed ? (
                        <Check size={22} />
                      ) : (
                        <Icon size={22} />
                      )}
                    </div>

                    <strong>
                      {step.title}
                    </strong>

                    <span>
                      {completed
                        ? "Completed"
                        : current
                          ? "In progress"
                          : "Pending"}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* EMPTY STATE */}

            {!order && !preview && (
              <div className={styles.emptyContent}>
                <Package
                  size={30}
                  strokeWidth={1.5}
                />

                <h3>
                  Nothing on the way yet.
                </h3>

                <p>
                  Explore the menu or build
                  your own meal.
                </p>

                <div className={styles.emptyActions}>
                  <Link
                    href="/menu"
                    className={styles.primaryButton}
                  >
                    Explore menu
                    <ArrowRight size={17} />
                  </Link>

                  <Link
                    href="/build-your-meal"
                    className={styles.secondaryButton}
                  >
                    Build your meal
                  </Link>
                </div>
              </div>
            )}

            <p className={styles.disclaimer}>
              {preview
                ? "Delivery demonstration only."
                : "Order status is stored on this device. Live tracking is unavailable."}
            </p>

          </section>

          {/* ORDER SUMMARY */}

          {order && (
            <aside className={styles.summary}>

              <div className={styles.summaryHeader}>
                <h2>Order details</h2>

                <span>{order.id}</span>
              </div>

              <p className={styles.orderDate}>
                {new Date(
                  order.createdAt
                ).toLocaleDateString("en-IN", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}
              </p>

              <div className={styles.orderItems}>
                {order.items.map((item) => (
                  <div
                    key={item.id}
                    className={styles.orderItem}
                  >
                    <div className={styles.itemImage}>
                      {item.image ? (
                        <img
                          src={item.image}
                          alt={item.name}
                          loading="lazy"
                        />
                      ) : (
                        <CookingPot
                          size={25}
                          strokeWidth={1.4}
                        />
                      )}
                    </div>

                    <div className={styles.itemInfo}>
                      <h3>{item.name}</h3>

                      <p>
                        Quantity: {item.quantity}
                      </p>

                      {item.meta && (
                        <small>{item.meta}</small>
                      )}
                    </div>

                    <strong>
                      {formatPrice(
                        item.price * item.quantity
                      )}
                    </strong>
                  </div>
                ))}
              </div>

              <div className={styles.total}>
                <span>Order total</span>

                <strong>
                  {formatPrice(order.total)}
                </strong>
              </div>

              <div className={styles.address}>
                <MapPin
                  size={22}
                  strokeWidth={1.7}
                />

                <div>
                  <h3>Delivery address</h3>

                  <strong>
                    {order.customerName}
                  </strong>

                  <p>{order.address}</p>

                  <p>{order.phone}</p>
                </div>
              </div>

              <Link
                href="/cart"
                onClick={handleReorder}
                className={styles.reorderButton}
              >
                <RotateCcw size={17} />

                Reorder

                <ArrowRight size={17} />
              </Link>

            </aside>
          )}

        </div>
      </div>
    </main>
  );
}