import Layout from "~/components/layout/Layout";
import Collapsible from "react-collapsible";

import categoriesData from "../../content/resources.json";
import { SectionHeading } from "~/components/SectionHeading";

const FILLS = ["var(--nb-yellow)", "var(--nb-blue)", "var(--nb-green)", "var(--nb-red)", "var(--nb-orange)"];

interface Entry {
  id: string;
  label: string;
  link: string;
}

interface Category {
  id: string;
  label: string;
  entries: Entry[];
}

const categories: Category[] = categoriesData.categories;

const ResourcesPage = () => {
  // get all the categories

  return (
    <Layout preview={false} title="Resources">
      <div className="max-w-4xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-12">
          <SectionHeading as="h1" color="var(--nb-blue)" tilt="rotate-1">
            Resources
          </SectionHeading>
        </div>

        <div className="space-y-6">
          {categories.map((cat, i) => (
            <Collapsible
              key={cat.id}
              trigger={
                <span className="flex w-full items-center justify-between gap-4">
                  <span className="flex items-center gap-3">
                    <span
                      aria-hidden="true"
                      className="h-4 w-4 shrink-0 rounded-full border-[3px] border-black"
                      style={{ background: FILLS[i % FILLS.length] }}
                    />
                    {cat.label}
                  </span>
                  <span aria-hidden="true" className="nb-chevron text-2xl leading-none">
                    +
                  </span>
                </span>
              }
              className="nb-card block overflow-hidden"
              openedClassName="nb-card block overflow-hidden"
              triggerClassName="nb-focus block w-full cursor-pointer px-6 py-4 text-lg font-bold hover:bg-nb-yellow hover:text-black transition-colors duration-100"
              triggerOpenedClassName="nb-focus nb-open block w-full cursor-pointer px-6 py-4 text-lg font-bold bg-nb-yellow text-black border-b-[3px] border-black"
              transitionTime={200}
            >
              <div className="p-6">
                <ul className="space-y-3">
                  {cat.entries.map((ent) => (
                    <li key={ent.id}>
                      <a
                        href={ent.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="nb-link"
                      >
                        {ent.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </Collapsible>
          ))}
        </div>
      </div>
    </Layout>
  );
};

export default ResourcesPage;
