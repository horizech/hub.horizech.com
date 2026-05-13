export = iconSize;
/**
 * The iconSize function is a Tailwind CSS plugin that generates utility classes for setting the size of icons.
 * It takes in an object with addUtilities, theme, e, and variants properties as parameters.
 * It returns nothing.
 */
declare const iconSize: {
    handler: import("tailwindcss/types/config").PluginCreator;
    config?: Partial<import("tailwindcss/types/config").Config>;
};
