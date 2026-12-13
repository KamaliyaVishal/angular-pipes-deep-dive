import { Pipe, PipeTransform } from "@angular/core";

@Pipe({
    name: "temperature"
})
export class TemperaturePipe implements PipeTransform {

    transform(value: string | number, inputUnit: "C" | "F", outputUnit?: "C" | "F"): string {

        if (typeof value === "string") {
            value = parseFloat(value);
        }

        if (inputUnit === "C" && outputUnit === "F") {
            return (value * (9 / 5) + 32).toFixed(2) + "°F";
        } else if (inputUnit === "F" && outputUnit === "C") {
            return ((value - 32) * (5 / 9)).toFixed(2) + "°C";
        } else if (inputUnit === "C" && !outputUnit) {
            return value.toFixed(2) + "°C";
        } else if (inputUnit === "F" && !outputUnit) {
            return value.toFixed(2) + "°F";
        }

        return value + "°" + outputUnit;
    }

}