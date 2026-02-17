import { Controller, Get, Param, Post, Body, Delete} from "@nestjs/common";
import { CarsService } from "./cars.service";

@Controller("cars")
export class CarsController {

    constructor(private readonly carsService: CarsService) {}

    @Get()
    findAllCars() {
        return this.carsService.findAllCars();
    }

    /**
     * 
     * @param id e merr id nga linki /cars/1 pra e mer id 1 dhe e dergon tek id qe gjendet ne return
     * @returns 
     */
    @Get(":id")
    findById(@Param("id") id: number) {
        return this.carsService.findById(id);
    }


    // krijimi i nje karroce te re me metoden POST dhe e dergon tek addCar ne service
    // @Body e merr te dhenat nga body i requestit dhe e dergon tek carData qe gjendet ne return
    @Post()
    addCar(@Body() carData: {id: number, name: string}) {
        return this.carsService.addCar(carData);
    }

    // delete car by id
    @Delete(":id")
    deleteCar(@Param("id") id: number) {
        return this.carsService.deleteCar(id);
    }
}