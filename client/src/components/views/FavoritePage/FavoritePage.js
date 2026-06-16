import React, { useEffect, useState } from 'react'
import './favorite.css';
import Axios from 'axios';
import { Popover, Input } from 'antd'; // Input 추가
import { IMAGE_BASE_URL } from '../../Config';

const { Search } = Input;

function FavoritePage() {

    const [Favorites, setFavorites] = useState([])
    // 1. 검색어 상태 추가
    const [SearchTerm, setSearchTerm] = useState("")

    useEffect(() => {
        fetchFavoredMovie()
    }, [])

    const fetchFavoredMovie = () => {
        Axios.post('/api/favorite/getFavoredMovie', { userFrom: localStorage.getItem('userId') })
            .then(response => {
                if (response.data.success) {
                    setFavorites(response.data.favorites)
                } else {
                    alert('영화 정보를 가져오는데 실패 했습니다.')
                }
            })
    }

    const onClickDelete = (movieId, userFrom) => {
        const variables = {
            movieId,
            userFrom
        }
        Axios.post('/api/favorite/removeFromFavorite', variables)
            .then(response => {
                if (response.data.success) {
                    fetchFavoredMovie()
                } else {
                    alert("리스트에서 지우는데 실패했습니다.")
                }
            })
    }

    // 2. 검색어 입력 핸들러
    const handleSearch = (event) => {
        setSearchTerm(event.currentTarget.value)
    }

    // 3. 필터링 로직: Favorites 목록 중 제목에 검색어가 포함된 것만 골라냄
    const filteredFavorites = Favorites.filter(favorite => {
        return favorite.movieTitle.toLowerCase().includes(SearchTerm.toLowerCase())
    })

    // 4. Favorites.map 대신 filteredFavorites.map 사용
    const renderCards = filteredFavorites.map((favorite, index) => {

        const content = (
            <div style={{ maxWidth: '300px' }}>
                {favorite.moviePost ?
                    <img src={`${IMAGE_BASE_URL}w500${favorite.moviePost}`} alt="moviePost" style={{ width: '100%' }} /> 
                    : "no image"
                }
            </div>
        )

        return (
            <tr key={index}>
                <Popover content={content} title={`${favorite.movieTitle}`} >
                    {/* 5. 영화 제목을 클릭하면 상세 페이지로 이동하게 <a> 태그 추가 */}
                    <td>
                        <a href={`/movie/${favorite.movieId}`} style={{ color: 'inherit', fontWeight: 'bold' }}>
                            {favorite.movieTitle}
                        </a>
                    </td>
                </Popover>
                <td>{favorite.movieRunTime} mins</td>
                <td><button onClick={() => onClickDelete(favorite.movieId, favorite.userFrom)}>Remove</button></td>
            </tr>
        )
    })

    return (
        <div style={{ width: '85%', margin: '3rem auto' }}>
            <h2> Favorite Movies </h2>
            <hr />

            {/* 6. 우측 상단 검색창 추가 */}
            <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '1rem' }}>
                <Search
                    placeholder="영화 제목 검색..."
                    onChange={handleSearch}
                    style={{ width: 250 }}
                    value={SearchTerm}
                />
            </div>

            <table>
                <thead>
                    <tr>
                        <th>Movie Title</th>
                        <th>Movie RunTime</th>
                        <td>Remove from favorites</td>
                    </tr>
                </thead>
                <tbody>
                    {renderCards}
                </tbody>
            </table>
        </div>
    )
}

export default FavoritePage