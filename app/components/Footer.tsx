import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-teal-deep font-sans text-white">
      <div className="max-w-[1344px] mx-auto px-[clamp(20px,4vw,48px)] pt-[72px] pb-9 flex flex-col gap-14">
        <div className="flex flex-wrap gap-x-16 gap-y-10">
          <div className="flex-[1.4_1_280px] flex flex-col gap-[18px]">
            <Image
              src="/images/redesign/sef-logo.png"
              alt="South East Flyers and Marketing Solutions"
              width={820}
              height={188}
              className="h-11 w-auto self-start brightness-0 invert"
            />
            <p className="m-0 text-base leading-relaxed text-[#D3E6E6] max-w-[320px]">
              Exclusive, GPS-tracked letterbox distribution across Melbourne&rsquo;s south-east and eastern suburbs.
            </p>
            <a href="tel:0402824070" className="font-heading font-semibold text-[24px] text-white no-underline transition-colors hover:text-white [font-variant-numeric:tabular-nums]">
              0402 824 070
            </a>
            <a href="mailto:abhiram@southeastflyers.com.au" className="text-base text-[#D3E6E6] no-underline break-all">
              abhiram@southeastflyers.com.au
            </a>
          </div>

          <nav aria-label="Services" className="flex-[1_1_160px] flex flex-col gap-3 text-base">
            <h3 className="m-0 mb-1 font-heading font-semibold text-sm">Services</h3>
            <Link href="/services/flyer-distribution" className="text-[#D3E6E6] no-underline transition-colors hover:text-white">Flyer distribution</Link>
            <Link href="/services/letterbox-distribution" className="text-[#D3E6E6] no-underline transition-colors hover:text-white">Letterbox drop</Link>
            <Link href="/services/targeted-flyer-distribution" className="text-[#D3E6E6] no-underline transition-colors hover:text-white">Targeted distribution</Link>
            <Link href="/services/gps-tracked-flyer-distribution" className="text-[#D3E6E6] no-underline transition-colors hover:text-white">GPS-tracked distribution</Link>
            <Link href="/services/catalogue-delivery" className="text-[#D3E6E6] no-underline transition-colors hover:text-white">Catalogue delivery</Link>
            <Link href="/services/pamphlet-delivery" className="text-[#D3E6E6] no-underline transition-colors hover:text-white">Pamphlet delivery</Link>
          </nav>

          <nav aria-label="Suburbs" className="flex-[1_1_160px] flex flex-col gap-3 text-base">
            <h3 className="m-0 mb-1 font-heading font-semibold text-sm">Suburbs</h3>
            <Link href="/melbourne/flyer-distribution-brighton" className="text-[#D3E6E6] no-underline transition-colors hover:text-white">Brighton</Link>
            <Link href="/melbourne/flyer-distribution-kew" className="text-[#D3E6E6] no-underline transition-colors hover:text-white">Kew</Link>
            <Link href="/melbourne/flyer-distribution-glen-waverley" className="text-[#D3E6E6] no-underline transition-colors hover:text-white">Glen Waverley</Link>
            <Link href="/melbourne/flyer-distribution-box-hill" className="text-[#D3E6E6] no-underline transition-colors hover:text-white">Box Hill</Link>
            <Link href="/melbourne/flyer-distribution-south-east-melbourne" className="text-[#D3E6E6] no-underline transition-colors hover:text-white">South-east Melbourne</Link>
            <Link href="/melbourne/flyer-distribution-melbourne" className="text-[#D3E6E6] no-underline transition-colors hover:text-white">All Melbourne suburbs</Link>
          </nav>

          <nav aria-label="Company" className="flex-[1_1_160px] flex flex-col gap-3 text-base">
            <h3 className="m-0 mb-1 font-heading font-semibold text-sm">Company</h3>
            <Link href="/letterbox-drop-cost" className="text-[#D3E6E6] no-underline transition-colors hover:text-white">Letterbox drop cost</Link>
            <Link href="/portfolio" className="text-[#D3E6E6] no-underline transition-colors hover:text-white">Our clients</Link>
            <Link href="/blog" className="text-[#D3E6E6] no-underline transition-colors hover:text-white">Blog</Link>
            <Link href="/contact" className="text-[#D3E6E6] no-underline transition-colors hover:text-white">Contact</Link>
          </nav>
        </div>

        <div className="flex flex-wrap gap-x-6 gap-y-2 pt-[26px] border-t border-white/20 text-[13px] text-[#C9E0E0]">
          <Link href="/" className="text-[#D3E6E6] no-underline transition-colors hover:text-white">Flyer distribution Melbourne</Link>
          <Link href="/services/letterbox-distribution" className="text-[#D3E6E6] no-underline transition-colors hover:text-white">Letterbox drops Melbourne</Link>
        </div>

        <div className="flex flex-wrap justify-between gap-4 text-[13px] text-[#C9E0E0]">
          <p className="m-0">&copy; {new Date().getFullYear()} South East Flyers and Marketing Solutions</p>
          <div className="flex gap-[22px]">
            <a href="https://www.linkedin.com/company/south-east-flyers-and-marketing-solutions" target="_blank" rel="noopener noreferrer" className="text-[#D3E6E6] no-underline transition-colors hover:text-white">LinkedIn</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
