import { Car } from './type';
import { Injectable } from '@nestjs/common';

@Injectable()
export class CarsService {
    private cars: Car[] = [
        {   
            id : 1 , 
            name : "BMW"
        },
        {
            id : 2 , 
            name : "Mercedes"
        }
    ]

    findAllCars() {
        return this.cars;
    }

    /**
     * param id e merr id nga linki /cars/1 pra e mer id 1 dhe e dergon tek id qe gjendet ne return
     */
    
    findById( id: number) {
        return this.cars.find(car => car.id == id );
    }

    addCar(carData: {id: number, name: string}) {
        this.cars.push(carData);
        return carData;
    }

    deleteCar(id: number) {
        const index = this.cars.findIndex(car => car.id == id);
        if (index !== -1) {
            const deletedCar = this.cars.splice(index, 1);
            return deletedCar[0];
        } else {
            return { message: `Car with id ${id} not found` };
        }
    }
}