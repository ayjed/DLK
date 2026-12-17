import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { NAV_CATEGORIES } from "@/components/layout/nav-data";

type MegaMenuProps = {
  isOpen: boolean;
  onClose: () => void;
};

export function MegaMenu({ isOpen, onClose }: MegaMenuProps) {
  if (!isOpen) return null;

  return (
    <div
      id="desktop-product-categories"
      role="region"
      aria-label="Product categories"
      className="absolute inset-x-0 top-full z-40 border-b border-[#d6cabb] bg-[#fcf8f2] shadow-xl motion-safe:animate-[home-intro-enter_250ms_ease-out_both]"
    >
      <Container className="py-8">
        <div className="grid grid-cols-4 gap-8">
          {NAV_CATEGORIES.map((category) => (
            <div key={category.slug}>
              <Link
                href={`/product-category/${category.slug}`}
                onClick={onClose}
                className="font-display text-xs font-bold uppercase tracking-[0.14em] text-ink hover:text-brand focus-visible:outline-2 focus-visible:outline-brand"
              >
                {category.name}
              </Link>
              {category.children ? (
                <ul className="mt-3 space-y-2 border-t border-line pt-3">
                  {category.children.map((sub) => (
                    <li key={sub.slug}>
                      <Link
                        href={`/product-category/${sub.slug}`}
                        onClick={onClose}
                        className="text-sm text-mute transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-brand"
                      >
                        {sub.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
          ))}
        </div>
        <div className="mt-6 border-t border-line pt-4">
          <Link
            href="/shop"
            onClick={onClose}
            className="text-xs font-semibold uppercase tracking-[0.12em] text-ink underline underline-offset-4 hover:text-brand focus-visible:outline-2 focus-visible:outline-brand"
          >
            View all products
          </Link>
        </div>
      </Container>
    </div>
  );
}
