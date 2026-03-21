// module-federation.d.ts

// ---------------------------
// RulesEngine Remote
// ---------------------------
declare module 'RulesEngine/RulesEngineApp' {
    import { HTMLElement } from 'react';

    export type MountOptions = {
        onNavigate?: (location: { pathname: string }) => void;
        defaultHistory?: any;
        initialPath?: string;
    };

    export function mount(
        el: HTMLElement,
        options?: MountOptions
    ): {
        /**
         * Called by the container to notify the child about a navigation change
         */
        onParentNavigate: ({ pathname }: { pathname: string }) => void;
    };
}