import React, { useEffect, useState } from 'react'
import { FaCode } from "react-icons/fa";
import { API_URL, API_KEY, IMAGE_BASE_URL } from '../../Config';
import MainImage from './Sections/MainImage';
import axios from 'axios';
import GridCards from '../commons/GridCards';
import { Row } from 'antd';

function LandingPage() {
    const [Movies, setMovies] = useState([])
    const [MainMovieImage, setMainMovieImage] = useState(null)
    const [CurrentPage, setCurrentPage] = useState(0)

    // 1. URL에서 검색어(?search=...)를 추출합니다.
    const searchParams = new URLSearchParams(window.location.search);
    const searchTerm = searchParams.get('search');

    useEffect(() => {
        // 2. 검색어가 들어오면 페이지를 1페이지로 초기화하고 데이터를 새로 가져옵니다.
        const endpoint = searchTerm 
            ? `${API_URL}search/movie?api_key=${API_KEY}&language=en-US&query=${searchTerm}&page=1`
            : `${API_URL}movie/popular?api_key=${API_KEY}&language=en-US&page=1`;
        
        // 검색어가 바뀔 때는 기존 리스트를 비우고 새로 시작해야 하므로 true를 전달합니다.
        fetchMovies(endpoint, true)

    }, [searchTerm]) // 3. searchTerm이 바뀔 때마다 이 useEffect가 실행됩니다.


    const fetchMovies = (endpoint, isNewSearch = false) => {
        fetch(endpoint)
            .then(response => response.json())
            .then(response => {
                console.log(response)
                // 4. 새로운 검색이거나 첫 로딩이면 목록을 새로 교체, 'Load More'면 기존 목록에 추가
                if (isNewSearch) {
                    setMovies([...response.results])
                } else {
                    setMovies([...Movies, ...response.results])
                }
                
                setMainMovieImage(response.results[0])
                setCurrentPage(response.page)
            })
    }

    const loadMoreItems = () => {
        // 5. 'Load More' 버튼도 검색 중일 때와 아닐 때를 구분해서 다음 페이지를 요청해야 합니다.
        const endpoint = searchTerm
            ? `${API_URL}search/movie?api_key=${API_KEY}&language=en-US&query=${searchTerm}&page=${CurrentPage + 1}`
            : `${API_URL}movie/popular?api_key=${API_KEY}&language=en-US&page=${CurrentPage + 1}`;
        
        fetchMovies(endpoint)
    }


    return (
        <div style={{ width: '100%', margin: '0' }}>

            {/* Main Image */}
            {MainMovieImage &&
                <MainImage
                    image={`${IMAGE_BASE_URL}w1280${MainMovieImage.backdrop_path}`}
                    title={MainMovieImage.original_title}
                    text={MainMovieImage.overview}
                />
            }


            <div style={{ width: '85%', margin: '1rem auto' }}>

                {/* 6. 제목을 상황에 맞게 변경 (검색 중이면 검색어 표시) */}
                <h2>{searchTerm ? `result of '${searchTerm}'` : "Movies by latest"}</h2>
                <hr />

                {/* Movie Grid Cards */}
                <Row gutter={[16, 16]} >
                    {Movies && Movies.map((movie, index) => (
                        <React.Fragment key={index}>
                            <GridCards
                                landingPage
                                image={movie.poster_path ?
                                    `${IMAGE_BASE_URL}w500${movie.poster_path}` : null}
                                movieId={movie.id}
                                movieName={movie.original_title}
                            />
                        </React.Fragment>
                    ))}
                </Row>

            </div>

            <div style={{ display: 'flex', justifyContent: 'center', margin: '2rem 0' }}>
                <button onClick={loadMoreItems}> Load More</button>
            </div>

        </div>
    )
}

export default LandingPage