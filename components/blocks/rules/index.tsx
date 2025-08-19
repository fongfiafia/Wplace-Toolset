import { Badge } from "@/components/ui/badge";
import Icon from "@/components/icon";
import { Section as SectionType } from "@/types/blocks/section";

export default function Rules({ section }: { section: SectionType }) {
  if (section.disabled) {
    return null;
  }

  // Separate rules into DO and DON'T categories
  const doRules = section.items?.filter((item) => item.label === "do") || [];
  const dontRules =
    section.items?.filter((item) => item.label === "dont") || [];

  return (
    <section
      id={section.name}
      className="py-20 bg-gradient-to-br from-red-50/50 via-background to-green-50/50 dark:from-red-950/20 dark:via-background dark:to-green-950/20"
    >
      <div className="container">
        {/* Header */}
        <div className="text-center mb-16">
          {section.label && (
            <Badge
              variant="outline"
              className="mb-6 text-primary border-primary/20"
            >
              {section.label}
            </Badge>
          )}
          <h2 className="mb-6 text-4xl font-bold lg:text-5xl">
            {section.title}
          </h2>
          <p className="mx-auto max-w-3xl text-lg text-muted-foreground">
            {section.description}
          </p>
        </div>

        <div className="mx-auto max-w-6xl grid gap-12 lg:grid-cols-2">
          {/* DON'T Rules */}
          <div className="space-y-6">
            <div className="flex items-center gap-3 mb-8">
              <div className="flex size-12 items-center justify-center rounded-xl bg-red-100 dark:bg-red-900/30">
                <Icon
                  name="RiCloseLine"
                  className="size-6 text-red-600 dark:text-red-400"
                />
              </div>
              <h3 className="text-2xl font-bold text-red-700 dark:text-red-300">
                DON'T
              </h3>
            </div>

            <div className="space-y-4">
              {dontRules.map((rule, i) => (
                <div
                  key={i}
                  className="group relative overflow-hidden rounded-xl border border-red-200 bg-red-50/50 p-6 transition-all duration-300 hover:border-red-300 hover:bg-red-100/50 dark:border-red-800/50 dark:bg-red-900/10 dark:hover:border-red-700 dark:hover:bg-red-900/20"
                >
                  <div className="flex items-start gap-4">
                    {rule.icon && (
                      <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400">
                        <Icon name={rule.icon} className="size-5" />
                      </div>
                    )}
                    <div className="flex-1">
                      <h4 className="mb-2 font-semibold text-red-900 dark:text-red-100">
                        {rule.title}
                      </h4>
                      <p className="text-sm text-red-700 dark:text-red-300">
                        {rule.description}
                      </p>
                    </div>
                  </div>

                  {/* Warning indicator */}
                  <div className="absolute right-4 top-4 opacity-30 group-hover:opacity-50 transition-opacity">
                    <Icon
                      name="RiErrorWarningLine"
                      className="size-5 text-red-500"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* DO Rules */}
          <div className="space-y-6">
            <div className="flex items-center gap-3 mb-8">
              <div className="flex size-12 items-center justify-center rounded-xl bg-green-100 dark:bg-green-900/30">
                <Icon
                  name="RiCheckLine"
                  className="size-6 text-green-600 dark:text-green-400"
                />
              </div>
              <h3 className="text-2xl font-bold text-green-700 dark:text-green-300">
                DO
              </h3>
            </div>

            <div className="space-y-4">
              {doRules.map((rule, i) => (
                <div
                  key={i}
                  className="group relative overflow-hidden rounded-xl border border-green-200 bg-green-50/50 p-6 transition-all duration-300 hover:border-green-300 hover:bg-green-100/50 dark:border-green-800/50 dark:bg-green-900/10 dark:hover:border-green-700 dark:hover:bg-green-900/20"
                >
                  <div className="flex items-start gap-4">
                    {rule.icon && (
                      <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400">
                        <Icon name={rule.icon} className="size-5" />
                      </div>
                    )}
                    <div className="flex-1">
                      <h4 className="mb-2 font-semibold text-green-900 dark:text-green-100">
                        {rule.title}
                      </h4>
                      <p className="text-sm text-green-700 dark:text-green-300">
                        {rule.description}
                      </p>
                    </div>
                  </div>

                  {/* Success indicator */}
                  <div className="absolute right-4 top-4 opacity-30 group-hover:opacity-50 transition-opacity">
                    <Icon
                      name="RiCheckboxCircleLine"
                      className="size-5 text-green-500"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
