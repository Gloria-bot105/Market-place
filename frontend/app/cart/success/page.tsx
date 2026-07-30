export default function CheckoutSuccessPage({
  searchParams,
}: {
  searchParams: { order_id?: string };
}) {
  return (
    <div className="text-center py-20">
      <h1 className="text-2xl font-bold mb-2">Merci pour ta commande 🎉</h1>
      <p className="text-gray-600">
        Commande #{searchParams.order_id} confirmée. Tu recevras un email de confirmation.
      </p>
    </div>
  );
}
