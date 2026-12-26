import Image, { type ImageProps } from "next/image";

type AnimalImageProps = Omit<ImageProps, "src" | "width" | "height"> & {
  /** 소문자 유형 (예: "infp") */
  type: string;
};

/** 유형별 동물 그림. 원본은 모두 가로세로 800px이다. */
export function AnimalImage({ type, alt, ...imageProps }: AnimalImageProps) {
  return (
    <Image src={`/mbti/${type}.webp`} alt={alt} width={800} height={800} {...imageProps} />
  );
}
