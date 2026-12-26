// NTS: .d.ts = A TypeScript declaration file
import "styled-components";
import type { darkTheme } from "./darkTheme";

/*
 *  NTS: `typeof` Infers the type from our theme object
 *  `AppTheme`A name for that inferred type
 */
type AppTheme = typeof darkTheme;

/*
 *  NTS: `declare module` Extends the library's existing declaration
 *  `extends AppTheme` Adds our theme properties to DefaultTheme
 */
declare module "styled-components" {
  // eslint-disable-next-line @typescript-eslint/no-empty-object-type -- Augments Styled Components with the application theme.
  export interface DefaultTheme extends AppTheme {}
}
