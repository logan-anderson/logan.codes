import Link from "next/link";

const AppFooter = () => {
  return (
    <footer className="nb-round mt-16 mb-8 border-[3px] border-nb-ink bg-nb-surface px-5 py-4 shadow-nb-sm">
      <div className="flex flex-col sm:flex-row items-center justify-center sm:justify-start gap-2 text-center">
        <p className="!my-0 font-bold">
          &copy; Logan |{" "}
          <Link href={"/resume"} className="nb-link">
            Resume
          </Link>
        </p>
        <p className="!my-0 !text-sm font-medium italic text-nb-muted">
          Built with help from a cloud coding agent.
        </p>
      </div>
    </footer>
  );
};
export default AppFooter;
