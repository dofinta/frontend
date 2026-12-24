import { useEffect, useRef, useState } from "react";

const PAYPAL_CLIENT_ID =
  "BAAh5ej-uZhXNHvOOdNE7Hzup_izvV81SDhZFlTCg3mT3ePEh8LdLcnJKSaPcDKzN9z1cj6C6Sdllj1xJ0";

type PayPalOrderActions = {
  order: {
    create: (order: {
      purchase_units: {
        amount: { currency_code: "USD"; value: string };
        description: string;
      }[];
    }) => Promise<string>;
    capture: () => Promise<{ id?: string; status?: string }>;
  };
};

type PayPalButtonInstance = {
  render: (container: HTMLElement) => Promise<void>;
  close: () => Promise<void>;
};

type PayPalButtonsOptions = {
  style: {
    color: "gold";
    label: "paypal";
    layout: "vertical";
    shape: "pill";
  };
  createOrder: (_data: unknown, actions: PayPalOrderActions) => Promise<string>;
  onApprove: (data: { orderID: string }, actions: PayPalOrderActions) => Promise<void>;
  onCancel: () => void;
  onError: (error: unknown) => void;
};

declare global {
  interface Window {
    paypal?: {
      Buttons: (options: PayPalButtonsOptions) => PayPalButtonInstance;
    };
  }
}

let paypalSdkPromise: Promise<void> | undefined;

function loadPayPalSdk() {
  if (window.paypal) {
    return Promise.resolve();
  }

  if (!paypalSdkPromise) {
    paypalSdkPromise = new Promise<void>((resolve, reject) => {
      const script = document.createElement("script");
      const params = new URLSearchParams({
        "client-id": PAYPAL_CLIENT_ID,
        currency: "USD",
        intent: "capture",
        components: "buttons",
      });

      script.src = `https://www.paypal.com/sdk/js?${params}`;
      script.async = true;
      script.dataset.paypalSdk = "true";
      script.onload = () => resolve();
      script.onerror = () => {
        paypalSdkPromise = undefined;
        script.remove();
        reject(new Error("PayPal checkout could not be loaded."));
      };
      document.head.appendChild(script);
    });
  }

  return paypalSdkPromise;
}

export function PayPalCheckoutButton({ amount, planName }: { amount: string; planName: string }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState("Loading PayPal checkout...");

  useEffect(() => {
    let active = true;
    let buttonInstance: PayPalButtonInstance | undefined;

    loadPayPalSdk()
      .then(() => {
        if (!active) {
          return;
        }

        const container = containerRef.current;
        const paypal = window.paypal;
        if (!container || !paypal) {
          throw new Error("PayPal checkout is unavailable after loading its SDK.");
        }

        buttonInstance = paypal.Buttons({
          style: {
            color: "gold",
            label: "paypal",
            layout: "vertical",
            shape: "pill",
          },
          createOrder: (_data, actions) =>
            actions.order.create({
              purchase_units: [
                {
                  amount: { currency_code: "USD", value: amount },
                  description: `Dofinta ${planName} plan`,
                },
              ],
            }),
          onApprove: async (data, actions) => {
            const order = await actions.order.capture();
            if (order.status !== "COMPLETED") {
              setStatus("Payment was not completed. Please try again.");
              return;
            }

            setStatus(`Payment complete. Confirmation: ${order.id ?? data.orderID}`);
          },
          onCancel: () => setStatus("Checkout canceled."),
          onError: (error) => {
            console.error("PayPal checkout failed", error);
            setStatus("PayPal couldn't complete the payment. Please try again.");
          },
        });

        return buttonInstance.render(container).then(() => {
          if (active) {
            setStatus("PayPal checkout is ready.");
          }
        });
      })
      .catch((error: unknown) => {
        console.error("PayPal checkout initialization failed", error);
        if (active) {
          setStatus("PayPal checkout couldn't load. Refresh the page to try again.");
        }
      });

    return () => {
      active = false;
      if (buttonInstance) {
        void buttonInstance.close().catch((error: unknown) => {
          console.error("PayPal checkout cleanup failed", error);
        });
      }
    };
  }, [amount, planName]);

  return (
    <div className="w-full">
      <div ref={containerRef} />
      <p
        className="mt-2 text-center text-xs text-muted-foreground"
        role="status"
        aria-live="polite"
      >
        {status}
      </p>
      <p className="mt-1 text-center text-[0.65rem] text-muted-foreground">
        PayPal Sandbox · one-time USD payment, not a recurring subscription
      </p>
    </div>
  );
}
