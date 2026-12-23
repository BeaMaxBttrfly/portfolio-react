import { useMantineColorScheme } from '@mantine/core';
import { useHotkeys } from '@mantine/hooks';
import { SunIcon, MoonIcon } from '@modulz/radix-icons';

function ColourToggle() {
  const { colorScheme, toggleColorScheme } = useMantineColorScheme();
  const dark = colorScheme === 'dark';

  useHotkeys([['mod+B', () => toggleColorScheme()]]);

  return (
    <button
      className="theme-toggle"
      type="button"
      onClick={() => toggleColorScheme()}
      aria-label={`Switch to ${dark ? 'light' : 'dark'} theme`}
      title={`Switch to ${dark ? 'light' : 'dark'} theme`}
    >
      {dark ? (
        <SunIcon aria-hidden="true" />
      ) : (
        <MoonIcon aria-hidden="true" />
      )}
    </button>
  );
}

export default ColourToggle;
