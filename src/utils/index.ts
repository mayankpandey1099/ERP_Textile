export default function formatNumber(number: number): string {
    return (number / 100000).toFixed(2);
}