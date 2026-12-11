import Link from "next/link";

const AppFooter = () => {
  return (
    <footer className="flex flex-wrap items-center justify-between p-4">
      <div className="w-full lg:w-auto lg:mr-6 mb-4 lg:mb-0 text-center dark:text-gray-50">
        &copy; Logan |{" "}
        <Link href={"/resume"} className="hover:underline">
          Resume
        </Link>
      </div>
    </footer>
  );
};
export default AppFooter;
