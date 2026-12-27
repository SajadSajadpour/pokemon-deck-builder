import {useEffect, useState} from 'react';
import axios from 'axios';

interface PokemonItem {
  name: string;
  image: string;
  utl: string;
}

interface CatalogProps {
  onAddToDeck: (pokemon: PokemonItem) => void;
  deckList: PokemonItem[];
}

const Catalog: React.FC<CatalogProps>({ onAddToDeck, deckList}) => {
    const [pkemon_list, set_pokemon_list] = useState<PokemonItem[]>([]);
    const []
}
