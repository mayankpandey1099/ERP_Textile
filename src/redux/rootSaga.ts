import { all, fork } from 'redux-saga/effects';
import jetSequencePostSaga from '../features/jetSequence/sagas';

export default function* rootSaga(): Generator<ReturnType<typeof all>, void, unknown>
{
  yield all([fork(jetSequencePostSaga)]);
}


