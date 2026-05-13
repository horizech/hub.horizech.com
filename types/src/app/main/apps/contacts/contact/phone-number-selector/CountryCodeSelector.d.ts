import * as React from 'react';
type CountryCodeSelectorProps = {
    value: string;
    onChange: (T: string) => void;
    className?: string;
};
/**
 * The country code selector.
 */
declare const CountryCodeSelector: React.ForwardRefExoticComponent<CountryCodeSelectorProps & React.RefAttributes<HTMLDivElement>>;
export default CountryCodeSelector;
