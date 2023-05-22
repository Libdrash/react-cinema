import React from 'react'
import { PropTypes } from 'prop-types'
import { Modal, Button } from 'antd'
import MaskedInput from 'react-maskedinput'
import styles from '../../pages/movie/MoviePage.module.css'

function MovieModal(props) {
  const {
    showModal,
    modalCodeButtonDisabled,
    onSubmitUpdatedSeats,
    onCloseModal,
    onBlurModalInputCode,
    onChangeModalInput,
    onClickModalButtonFetch,
  } = props

  return (
    <Modal
      className={styles.modal}
      onOk={onSubmitUpdatedSeats}
      onCancel={onCloseModal}
      open={showModal}
      cancelText="Отмена"
      okText="Ок"
    >
      <MaskedInput
        mask="+7 (111) 111-11-11"
        name="phoneNumber"
        placeholder="Введите номер..."
        className={styles.phoneInput}
        onChange={onChangeModalInput}
      />
      <Button
        onClick={onClickModalButtonFetch}
        disabled={modalCodeButtonDisabled}
        className="getCodeButton"
      >
        Получить код
      </Button>
      <input onBlur={onBlurModalInputCode} placeholder="Введите код" />
    </Modal>
  )
}
MovieModal.propTypes = {
  onSubmitUpdatedSeats: PropTypes.func.isRequired,
  onCloseModal: PropTypes.func.isRequired,
  onBlurModalInputCode: PropTypes.func.isRequired,
  onChangeModalInput: PropTypes.func.isRequired,
  onClickModalButtonFetch: PropTypes.func.isRequired,
  showModal: PropTypes.bool.isRequired,
  modalCodeButtonDisabled: PropTypes.bool.isRequired,
}
export default MovieModal
