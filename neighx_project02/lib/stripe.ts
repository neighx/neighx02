export async function createStripeCheckout(
  menuTitle: string,
  menuPrice: number,
  profileName: string,
  bookingData: {
    profile_id: string;
    user_id: string;
    user_name: string;
    date: string;
    time: string;
  }
) {
  const response = await fetch('/api/create-checkout', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      menuTitle,
      menuPrice,
      profileName,
      bookingData,
    }),
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.error || 'Failed to create checkout session');
  }

  const { url } = await response.json();
  return url;
}

export function getStripePublicKey() {
  return process.env.NEXT_PUBLIC_STRIPE_PUBLIC_KEY || '';
}
