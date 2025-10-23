import NavItems from "@/components/NavItems";
import UserDropdown from "@/components/UserDropdown";
import Image from "next/image";
import Link from "next/link";

const Header = () => {
  return (
    <header className="sticky top-0 header">
      <div className="container header-wrapper">
        <Link href={"/"}>
          <Image
            src="/assets/icons/logo.svg"
            alt="Singnalist"
            width={140}
            height={32}
            className=""
          />
        </Link>
        <nav className="hidden sm:block">
          {/* NavItems */}
          <NavItems />
        </nav>
        {/* User Dropdown */}
        <UserDropdown />
      </div>
    </header>
  );
};

export default Header;
