import { Injectable } from '@nestjs/common';
import { CreateVoitureDto } from './dto/create-voiture.dto';
import { UpdateVoitureDto } from './dto/update-voiture.dto';

@Injectable()
export class VoitureService {

  private voitures = [
    { id: 1, marque: 'Peugeot', modele: '208', annee: 2020 },
    { id: 2, marque: 'Renault', modele: 'Clio', annee: 2019 },
    { id: 3, marque: 'Citroen', modele: 'C3', annee: 2021 },
  ];


  create(createVoitureDto: CreateVoitureDto) {
    return 'This action adds a new voiture';
  }

  findAll() {
    return this.voitures;
  }

  findOne(id: number) {
    return this.voitures.find(voiture => voiture.id === id);
  }

  update(id: number, updateVoitureDto: UpdateVoitureDto) {
    return `This action updates a #${id} voiture`;
  }

  remove(id: number) {
    return `This action removes a #${id} voiture`;
  }
}
