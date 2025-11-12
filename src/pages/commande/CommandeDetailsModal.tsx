import * as DialogPrimitive from "@radix-ui/react-dialog";
import { X, FileText, Tag, ShoppingCart, Info } from "lucide-react";

interface CommandeDetails {
  id: string;
  description: string;
  price: number;
  status: string;
  items: { name: string; quantity: number }[];
}

export function CommandeDetailsModal({
  selectedDetails,
  onClose,
}: {
  selectedDetails: CommandeDetails | null;
  onClose: (open: boolean) => void;
}) {
  return (
    <DialogPrimitive.Root open={!!selectedDetails} onOpenChange={onClose}>
      <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm" />
      <DialogPrimitive.Content className="fixed z-50 left-1/2 top-1/2 w-[90%] max-w-md -translate-x-1/2 -translate-y-1/2 bg-white p-6 rounded-lg shadow-lg">
        {selectedDetails && (
          <div>
            <div className="flex justify-between items-center border-b pb-2 mb-4">
              <h3 className="text-xl font-semibold flex items-center gap-2">
                <FileText className="w-5 h-5 text-blue-500" />
                Détails de la commande
              </h3>
              <DialogPrimitive.Close className="text-gray-600 hover:text-gray-900">
                <X className="w-5 h-5" />
              </DialogPrimitive.Close>
            </div>

            <div className="space-y-3">
              <p className="flex items-center gap-2 text-gray-700">
                <Tag className="w-5 h-5 text-green-500" />
                <strong>Référence:</strong> {selectedDetails.id}
              </p>

              <p className="flex items-center gap-2 text-gray-700">
                <Info className="w-5 h-5 text-yellow-500" />
                <strong>Description:</strong> {selectedDetails.description}
              </p>

              <p className="flex items-center gap-2 text-gray-700">
                <ShoppingCart className="w-5 h-5 text-red-500" />
                <strong>Prix:</strong> {selectedDetails.price} €
              </p>

              <p className="flex items-center gap-2 text-gray-700">
                <span className="w-5 h-5 bg-gray-300 rounded-full flex items-center justify-center text-xs font-semibold uppercase">
                  {selectedDetails.status[0]}
                </span>
                <strong>Statut:</strong> {selectedDetails.status}
              </p>
            </div>

            <div className="mt-4 border-t pt-3">
              <h4 className="text-lg font-medium mb-2">Articles commandés:</h4>
              <ul className="ml-4 list-disc text-gray-700">
                {selectedDetails.items.map((item, index) => (
                  <li key={index} className="flex items-center gap-2">
                    <ShoppingCart className="w-4 h-4 text-gray-500" />
                    {item.quantity} x {item.name}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </DialogPrimitive.Content>
    </DialogPrimitive.Root>
  );
}
