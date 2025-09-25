"use client";

import { AnimatePresence, motion } from "framer-motion";

type Props = {
  open: boolean;
  onClose: () => void;
};

export default function TermsModal({ open, onClose }: Props) {
  function accept(value: boolean) {
    try {
      localStorage.setItem("terms", JSON.stringify({ accepted_terms: value }));
    } catch {}
    onClose();
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-[100] flex items-center justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.div
            initial={{ scale: 0.96, opacity: 0, y: 8 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.98, opacity: 0, y: 8 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="relative z-10 w-full max-w-[640px] rounded-xl bg-white shadow-card p-6"
          >
            <h2 className="text-h3 leading-h3 font-semibold text-text-primary mb-3">
              Terms & Conditions
            </h2>
            <div className="max-h-[50vh] overflow-y-auto pr-2 text-body leading-body text-text-secondary space-y-4">
              <p>
                These are placeholder Terms and Conditions used for layout only.
                Replace this content with your own policy text. Continue
                scrolling to test overflow behavior.
              </p>
              <p>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer
                ac semper neque. Morbi commodo, purus sed tincidunt auctor,
                neque nunc aliquam arcu, sed facilisis lorem erat id mi.
              </p>
              <p>
                Nulla facilisi. Sed non magna at dui fermentum dictum.
                Vestibulum ante ipsum primis in faucibus orci luctus et ultrices
                posuere cubilia curae.
              </p>
              <p>
                Cras accumsan, quam sed blandit vehicula, nunc tortor tempus
                massa, vitae vulputate lorem odio non mauris. In at urna
                fringilla, vulputate lorem eget, ornare dolor.
              </p>
            </div>
            <div className="mt-6 flex items-center justify-end gap-3">
              <button
                className="h-10 px-4 rounded-md bg-gray-100 text-text-primary hover:bg-gray-200 transition"
                onClick={() => accept(false)}
              >
                Decline
              </button>
              <button
                className="h-10 px-4 rounded-[26px] bg-primary text-black hover:bg-primary-dark shadow-elevation1 transition"
                onClick={() => accept(true)}
              >
                Accept
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
