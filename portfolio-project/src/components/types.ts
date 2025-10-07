export interface CubeFace {
    label: string;
    icon?: string;
    description: string;
    onClick?: () => void; // For internal navigation
    href?: string;        // For external or normal link
}