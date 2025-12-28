import React from 'react';

import Link from 'next/link';

import Globe from '@/assets/svg/globe';
import GoogleButton from '@/components/google-button';
import {Button} from '@/components/primitives/button';

function page() {
  return (
    <div className="bg-gray-100 h-dvh max-h-dvh w-full max-w-full flex flex-row ">
      <div className="w-full h-full flex flex-col items-center justify-between gap-6 pt-6">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="52"
          height="47"
          viewBox="0 0 52 47"
          fill="none"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M23.0729 30.0666L21.8076 26.9409L18.6776 28.2045L17.4123 25.0789L22.1036 23.1872C22.9619 22.8399 23.9535 23.2611 24.3012 24.1183L26.1955 28.803L23.0729 30.0666ZM13.5571 23.0025L14.8743 19.899L11.7665 18.5838L13.0836 15.4803L17.7453 17.4532C18.5962 17.8153 19.0032 18.8128 18.6406 19.6626L16.6649 24.3178L13.5571 23.0025ZM11.8331 11.2907L14.9631 10.0271L13.6977 6.90148L16.8277 5.63793L18.722 10.3227C19.0698 11.1798 18.648 12.17 17.7897 12.5173L13.0984 14.4089L11.8331 11.2833V11.2907ZM18.907 1.78817L22.0148 3.10345L23.3319 -5.72205e-06L26.4397 1.31527L24.464 5.97045C24.1014 6.8202 23.1025 7.22661 22.2516 6.86454L17.5899 4.89163L18.907 1.78817ZM30.6352 0.0664959L31.9005 3.19212L35.0305 1.92857L36.2958 5.05419L31.6045 6.94582C30.7462 7.29311 29.7547 6.87193 29.4069 6.01478L27.5126 1.33004L30.6426 0.0664959H30.6352ZM40.151 7.13794L38.8339 10.2414L41.9417 11.5567L40.6245 14.6601L35.9629 12.6872C35.1119 12.3251 34.7049 11.3276 35.0675 10.4778L37.0432 5.82266L40.151 7.13794ZM41.8751 18.8498L38.7451 20.1133L40.0104 23.239L36.8804 24.5025L34.9861 19.8178C34.6383 18.9606 35.0601 17.9705 35.9185 17.6232L40.6097 15.7316L41.8751 18.8498ZM34.8011 28.3449L31.6933 27.0296L30.3762 30.1331L27.2684 28.8178L29.2441 24.1626C29.6067 23.3128 30.6056 22.9064 31.4566 23.2685L36.1182 25.2414L34.8011 28.3449Z"
            fill="#1F211F"
          />
          <path
            d="M2.97717 34.1302H0.742109C0.331766 34.1476 0 34.4875 0 34.9057V46.0414C0 46.4684 0.349228 46.8169 0.777032 46.8169H2.97717V42.1117H4.66219L8.137 46.8169H11.7777L7.22901 40.9092L11.2364 34.1302H7.92747L4.8368 39.5935H2.96844V34.1302H2.97717ZM44.8234 34.1302V46.8169H47.6696V34.1302H44.8234ZM37.8388 41.554C37.9087 40.796 38.546 40.247 39.5588 40.247C40.4668 40.247 41.0779 40.8395 41.0779 41.554H37.8388ZM43.0598 44.0983C42.4661 44.3772 41.3224 44.595 40.231 44.595C38.9564 44.595 37.9698 44.1506 37.8475 43.2096H43.6185C44.2297 39.6458 42.047 37.9641 39.5151 37.9641C38.223 37.9641 37.1491 38.3911 36.311 39.2188C35.4815 40.0466 35.0712 41.1358 35.0712 42.4864C35.0712 43.8369 35.5339 44.9435 36.4419 45.7713C37.3499 46.5816 38.6071 46.9912 40.2136 46.9912C41.4533 46.9912 42.7105 46.6426 43.4527 46.2157L43.0685 44.0896L43.0598 44.0983ZM22.0013 37.2322C22.9093 37.2322 23.5729 36.5874 23.5729 35.6812C23.5729 34.775 22.9093 34.1302 22.0013 34.1302C21.0934 34.1302 20.4473 34.775 20.4473 35.6812C20.4473 36.5874 21.0584 37.2322 22.0013 37.2322ZM20.5782 38.1558V46.8169H23.4244V38.1558H20.5782ZM13.5937 41.554C13.6635 40.796 14.3009 40.247 15.3136 40.247C16.2216 40.247 16.8328 40.8395 16.8328 41.554H13.5937ZM18.8146 44.0983C18.221 44.3772 17.0772 44.595 15.9859 44.595C14.7112 44.595 13.7334 44.1506 13.6024 43.2096H19.3734C19.9846 39.6458 17.8019 37.9641 15.27 37.9641C13.9778 37.9641 12.904 38.3911 12.0658 39.2188C11.2364 40.0466 10.8261 41.1358 10.8261 42.4864C10.8261 43.8369 11.2888 44.9435 12.1968 45.7713C13.1048 46.5816 14.362 46.9912 15.9684 46.9912C17.2082 46.9912 18.4654 46.6426 19.2075 46.2157L18.8234 44.0896L18.8146 44.0983ZM29.5621 40.5171C30.6709 40.5171 31.4829 41.31 31.4829 42.4951C31.4829 43.6801 30.6709 44.4556 29.5621 44.4556C28.4533 44.4556 27.7112 43.6627 27.7112 42.4951C27.7112 41.3275 28.5057 40.5171 29.5621 40.5171ZM27.6763 34.1128H24.8999V46.8169H27.6588V46.1547C28.8811 46.1547 28.0343 46.9999 30.3042 46.9999C32.8885 46.9999 34.3553 44.9522 34.3553 42.5125C34.3553 40.0727 32.906 37.9728 30.313 37.9728C28.0343 37.9728 28.8986 38.8267 27.6676 38.8267V34.1215L27.6763 34.1128ZM49.1538 34.1302V46.8169H51.223C51.6508 46.8169 52 46.4684 52 46.0414V34.9057C52 34.4788 51.6508 34.1302 51.223 34.1302H49.1538Z"
            fill="#1F211F"
          />
        </svg>
        <div className=" w-[450px] bg-white rounded-md pb-10">
          <div className="h3 text-center mt-10">Entra o crea una cuenta</div>
          <div className="text-md font-regular text-center text-primary-dark mx-10">
            Usa tu correo electrónico u otro servicio para acceder a Keibell
            gratis.
          </div>
          <div className="px-10">
            <GoogleButton />
            <div className="mt-10">
              <div className="text-md text-center">
                O usa tu correo electrónico
              </div>
              <Button
                asChild
                className="bg-primary-dark text-white w-full mt-4 rounded-full"
              >
                <Link href="/login/email">Entrar con tu email</Link>
              </Button>
            </div>
          </div>
          <div className="text-center mt-20">
            <div className="text-md">
              ¿No tienes cuenta? <span className="link">Crear una ahora</span>
            </div>
          </div>
        </div>
        <div className="w-[450px] flex items-center justify-between mb-10">
          <div className="text-gray-700 flex justify-center items-center gap-2 rounded-full border border-gray-700 px-2">
            <Globe />
            <div>ES</div>
          </div>
          <div className="flex gap-4 text-sm text-gray-700 underline">
            <Link href={'/help'}>Ayuda</Link>
            <Link href={'/privacy'}>Privacidad</Link>
            <Link href={'/terms'}>Términos</Link>
          </div>
        </div>
      </div>
      <div className="hidden w-full h-full lg:grid grid-cols-3">
        <div className="w-full h-full flex flex-col items-center justify-between ">
          <div className="bg-gradient-to-b from-[#FCF1E4] to-[#00CCC0] w-[50%] h-40 rounded-b-full"></div>
          <div className="bg-gradient-to-b p-7 from-[#00CCC0] to-[#7885FF]  rounded-full my-20 flex items-center justify-center">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="60"
              height="60"
              viewBox="0 0 60 60"
              fill="none"
            >
              <path
                d="M9.375 29.9897V15C9.375 10.2347 11.8185 7.5 16.25 7.5H43.75C48.1815 7.5 50.625 10.2347 50.625 15V30"
                stroke="white"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M7.5 38.0896V52.4998L15 52.5V45.2947H45L45 52.5H52.5V38.0894C39.6577 29.8034 20.3423 29.8036 7.5 38.0896Z"
                stroke="white"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M16.875 28.125V20.7317C16.875 19.6418 17.5781 18.75 18.4375 18.75H24.6875C25.5469 18.75 26.25 19.6418 26.25 20.7317V26.6006"
                stroke="white"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M33.75 26.6006V20.7317C33.75 19.6418 34.4531 18.75 35.3125 18.75H41.5625C42.4219 18.75 43.125 19.6418 43.125 20.7317V28.125"
                stroke="white"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <div className="rounded-t-full rounded-b-none bg-gradient-to-b from-[#7885FF] to-[#1A3C3F] w-[50%] h-full"></div>
        </div>
        <div className="w-full h-full flex flex-col items-center justify-between ">
          <div className="bg-gradient-to-b from-[#FCF1E4] to-[#B7C8E9] w-[50%] h-full rounded-b-full"></div>
          <div className="rounded-full bg-gradient-to-b from-[#B7C8E9] to-[#7885FF] w-[50%] h-96 my-4"></div>
          <div className="bg-gradient-to-b p-7 from-[#7885FF] to-[#1A3C3F]  rounded-full my-4 flex items-center justify-center">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="60"
              height="60"
              viewBox="0 0 60 60"
              fill="none"
            >
              <path
                d="M41.25 16.3043L20.6523 32.0772C19.4659 32.9217 18.75 34.3826 18.75 35.9348V53.9674C18.75 55.2228 19.6705 56.25 20.7955 56.25H39.2045C40.3295 56.25 41.25 55.2228 41.25 53.9674V16.3043ZM41.25 16.3043C41.25 12.8348 39.9818 9.70761 37.9568 7.425C35.9318 5.14239 33.1091 3.75 30 3.75C26.8909 3.75 24.0886 5.16522 22.0432 7.425C20.5909 9.04565 19.5273 11.1228 19.0364 13.4511"
                stroke="white"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </div>
        <div className="w-full h-full flex flex-col items-center justify-between ">
          <div className="bg-gradient-to-b from-[#FCF1E4] to-[#E7F53C] w-[50%] h-full rounded-b-full"></div>
          <div className="bg-gradient-to-b p-7 from-[#E7F53C] to-[#00CCC0]  rounded-full my-4 flex items-center justify-center">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="60"
              height="60"
              viewBox="0 0 60 60"
              fill="none"
            >
              <path
                d="M30 15C32.0711 15 33.75 13.3211 33.75 11.25C33.75 9.17893 32.0711 7.5 30 7.5C27.9289 7.5 26.25 9.17893 26.25 11.25C26.25 13.3211 27.9289 15 30 15Z"
                stroke="white"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M48.75 31.875C48.75 22.5563 40.3618 15 30 15C19.6382 15 11.25 22.5563 11.25 31.875V35.625H48.75V31.875Z"
                stroke="white"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M43.125 35.625H16.875V43.125H43.125V35.625Z"
                stroke="white"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M50.625 43.125H9.375V52.5H50.625V43.125Z"
                stroke="white"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <div className="rounded-t-full rounded-b-none bg-gradient-to-b from-[#00CCC0] to-[#1A3C3F] w-[50%] h-full"></div>
        </div>
      </div>
    </div>
  );
}

export default page;
