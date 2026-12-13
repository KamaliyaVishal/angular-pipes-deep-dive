import { Pipe, PipeTransform } from "@angular/core";

@Pipe({
    name: "temperature"
})
export class TemperaturePipe implements PipeTransform {

    transform(value: string | number) {

        if (typeof value === "string") {
            value = parseFloat(value);
        }

        return value * (9 / 5) + 32 + "°F";
    }

}