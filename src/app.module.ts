import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { CarsModule } from './cars/cars.module';
import { UserController } from './user/user.controller';
import { ProductsModule } from './products/products.module';
import { VoitureModule } from './voiture/voiture.module';

@Module({
  
  imports: [CarsModule, ProductsModule, VoitureModule],
  controllers: [AppController, UserController],
  providers: [AppService],

})
export class AppModule {}
