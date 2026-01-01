'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';

import classes from './image-picker.module.css';

export default function ImagePicker({ label, name }) {
  const [pickedImage, setPickedImage] = useState();
  const imageInput = useRef();

  useEffect(() => {
    return () => {
      if (pickedImage) {
        URL.revokeObjectURL(pickedImage); // Libera memória quando componente desmonta ou muda
      }
    };
  }, [pickedImage]);

  function handlePickClick() {
    imageInput.current.click();
  }

  function handleImageChange(event) {
    const file = event.target.files[0];

    if (!file) {
      setPickedImage(null);
      return;
    }

    // Abordagem Sênior: Zero custo de memória inicial
    // Cria URL temporária (blob:http://...)
    const objectUrl = URL.createObjectURL(file);
    setPickedImage(objectUrl);

    /* const fileReader = new FileReader();
    fileReader.onload = () => setPickedImage(fileReader.result);
    fileReader.readAsDataURL(file); */
  }

  return (
    <div className={classes.picker}>
      <label htmlFor={name}>{label}</label>
      <div className={classes.controls}>
        <div className={classes.preview}>
          {!pickedImage && <p>Nenhuma imagem selecionada.</p>}
          {pickedImage && <Image src={pickedImage} alt="The image selected by the user." fill />}
        </div>
        <input
          className={classes.input}
          type="file"
          name={name}
          id={name}
          accept="image/png, image/jpeg"
          ref={imageInput}
          onChange={handleImageChange}
          required // Validação HTML5 básica (primeira linha de defesa)
        />
        <button className={classes.button} type="button" onClick={handlePickClick}>
          Escolher Imagem
        </button>
      </div>
    </div>
  );
}
