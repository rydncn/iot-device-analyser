import { ModeToggle } from "./mode-toggle.tsx";
import { buttonVariants } from "./ui/button.tsx";

export const Navigation = () => {
  return (
    <nav className="border-b text-sm">
      <div className="container">
        <ul className="flex items-center -ml-4">
          <li className="nav__item">
            <a href="/" className={buttonVariants({ variant: "ghost" })}>
              Overview
            </a>
          </li>
          <li className="nav__item">
            <a href="/users" className={buttonVariants({ variant: "ghost" })}>
              Users
            </a>
          </li>
          <li className="nav__item">
            <a
              href="/vulnerabilities"
              className={buttonVariants({ variant: "ghost" })}
            >
              Vulnerabilities
            </a>
          </li>
          <li className="nav__item">
            <a href="/scans" className={buttonVariants({ variant: "ghost" })}>
              Scans
            </a>
          </li>
          <li className="nav__item">
            <a href="/report" className={buttonVariants({ variant: "ghost" })}>
              Report
            </a>
          </li>
          <li className="ml-auto my-3">
            <ModeToggle />
          </li>
        </ul>
      </div>
    </nav>
  );
};
