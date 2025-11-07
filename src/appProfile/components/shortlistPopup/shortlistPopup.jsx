import {useEffect, useState} from 'react';
import {useContextSelector} from 'use-context-selector';

import {OperationType} from '../../constants/operationType.js';
import {VIEW_PEOPLE, VIEW_PROFILE} from '../../constants/views.js';
import {Context} from '../../ContextWrapper.js';
import {saveShortlists} from '../../lib/company.js';
import {checkIsAccountFree} from '../../lib/user.js';
import {ShortlistPopupError} from './components/shortlistPopupError.jsx';
import {ShortlistPopupNoAccess} from './components/shortlistPopupNoAccess.jsx';
import {ShortlistPopupSelectStep} from './components/shortlistPopupSelectStep.jsx';
import {ShortlistPopupSucceedStep} from './components/shortlistPopupSucceedStep.jsx';

const ShortlistPopupSteps = {
  SELECT_STEP: 1,
  SUCCEED_STEP: 2,
  ERROR_STEP: 3,
  NO_ACCESS_STEP: 4,
};

export function ShortlistPopup() {
  const shortlistPopup = useContextSelector(Context, (c) => c.shortlistPopup);
  const setShortlistPopup = useContextSelector(Context, (c) => c.setShortlistPopup);
  const setPopupActive = useContextSelector(Context, (c) => c.setPopupActive);

  const shortlists = useContextSelector(Context, (c) => c.user.shortlists);
  const view = useContextSelector(Context, (c) => c.view);
  const companyName = useContextSelector(Context, (c) => c.company.companyName);
  const companyId = useContextSelector(Context, (c) => c.company.id);
  const peopleId = useContextSelector(Context, (c) => c.personnel.id);
  const selected = useContextSelector(Context, (c) => c.selected);
  const refreshUser = useContextSelector(Context, (c) => c.refreshUser);
  const accountType = useContextSelector(Context, (c) => c.user?.accountType);

  const getInitialStep = () =>
    checkIsAccountFree(accountType) ? ShortlistPopupSteps.NO_ACCESS_STEP : ShortlistPopupSteps.SELECT_STEP;

  const [step, setStep] = useState(getInitialStep());
  const [listsNames, setListsNames] = useState('');
  const [addedText, setAddedText] = useState('');
  const [operationType, setOperationType] = useState(
    view === VIEW_PROFILE ? OperationType.COMPANY : OperationType.PEOPLE,
  );
  const [error, setError] = useState('');
  const [errorStatusCode, setErrorStatusCode] = useState(500);

  useEffect(() => {
    if (view === VIEW_PROFILE) {
      setAddedText(companyName);
      setOperationType(OperationType.COMPANY);
    } else {
      if (!!peopleId) {
        const peopleIdFound = selected.find((p) => p === peopleId);
        setAddedText(`${!peopleIdFound ? selected?.length + 1 : selected?.length + 1} records`);
      } else {
        setAddedText(`${selected?.length} records`);
      }
      setOperationType(OperationType.PEOPLE);
    }
  }, [view, companyName, selected]);

  useEffect(() => {
    if (view === VIEW_PEOPLE && checkIsAccountFree(accountType)) {
      setStep(ShortlistPopupSteps.NO_ACCESS_STEP);
    }
  }, [view, accountType]);

  if (!shortlistPopup) {
    return null;
  }

  const handleConfirmClick = async (lists) => {
    let selectedRecords = selected;
    if (!!peopleId && operationType === OperationType.PEOPLE) {
      if (!selected.length) {
        selectedRecords = [peopleId];
      } else if (!selected.find((p) => p === peopleId)) {
        selectedRecords = [...selected, peopleId];
      }
    } else if (operationType === OperationType.COMPANY) {
      selectedRecords = [companyId];
    }
    const {errorMsg, errorStatusCode} = await saveShortlists(lists, operationType, selectedRecords, false);

    if (!errorMsg) {
      await refreshUser();
      setListsNames(lists.map((i) => i.name).join(', '));
      setStep(ShortlistPopupSteps.SUCCEED_STEP);
    } else {
      setError(errorMsg);
      setErrorStatusCode(errorStatusCode);
      setStep(ShortlistPopupSteps.ERROR_STEP);
    }
  };
  const handleClose = () => {
    setStep(ShortlistPopupSteps.SELECT_STEP);
    setShortlistPopup(false);
    setPopupActive(false);
  };

  switch (step) {
    case ShortlistPopupSteps.SELECT_STEP:
      return (
        <ShortlistPopupSelectStep
          operationType={operationType}
          shortlists={shortlists}
          handleConfirmClick={handleConfirmClick}
          handleClose={handleClose}
        />
      );

    case ShortlistPopupSteps.SUCCEED_STEP:
      return <ShortlistPopupSucceedStep addedText={addedText} listsNames={listsNames} handleClose={handleClose} />;

    case ShortlistPopupSteps.ERROR_STEP:
      return <ShortlistPopupError errorStatusCode={errorStatusCode} handleClose={handleClose} error={error} />;

    case ShortlistPopupSteps.NO_ACCESS_STEP:
      return <ShortlistPopupNoAccess handleClose={handleClose} />;
  }
}
