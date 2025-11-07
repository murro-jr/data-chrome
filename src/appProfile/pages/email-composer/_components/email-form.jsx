'use client';

import {useContextSelector} from 'use-context-selector';
import '../email-composer.css';
import {Context} from '../../../ContextWrapper';
import {useContext, useEffect, useRef, useState} from 'react';
import {createAIEmail, publishEmail} from '../../../lib/email';
import {REG_EXPS} from '../../../constants/regexps';
import PropTypes from 'prop-types';
import EmojiPicker from 'emoji-picker-react';
import {viewEmail} from '../../../lib/user';
import {Button} from '../../../../common/components/button/button';
import {INFINITY_CREDITS} from '../../../constants/credits';

export function EmailForm({handleBackBtn, setMessageState}) {
  const showEmailOptions = useContextSelector(Context, (c) => c.showEmailOptions);
  const company = useContextSelector(Context, (c) => c.company);
  const credit = useContextSelector(Context, (c) => c.user?.credit);
  const creditMonthly = useContextSelector(Context, (c) => c.user?.creditMonthly);
  const aiTokensUsed = useContextSelector(Context, (c) => c.user?.aiTokensUsed);
  const setUserCredit = useContextSelector(Context, (c) => c.setUserCredit);
  const setAiTokens = useContextSelector(Context, (c) => c.setAiTokens);
  const emailWriterData = useContextSelector(Context, (c) => c.emailWriterData);
  const setUpgradePlanPopup = useContextSelector(Context, (c) => c.setUpgradePlanPopup);
  const setPopupActive = useContextSelector(Context, (c) => c.setPopupActive);

  const {email, tab, item} = emailWriterData;

  const [isEmailEnabled, setIsEmailEnabled] = useState(
    !!email?.length &&
      (credit > 0 || credit === INFINITY_CREDITS || creditMonthly === INFINITY_CREDITS || creditMonthly === 0),
  );

  useEffect(() => {
    console.log('CREDITS: ', credit, ', ', creditMonthly);
  }, [credit, creditMonthly]);

  const editorRef = useRef(null);
  const emojiPickerRef = useRef(null);
  const [isHiddenEmail, setIsHiddenEmail] = useState(email === '***' || email === 'hidden.email@hidden.email');
  const [toEmail, setToEmail] = useState(email);
  const [subject, setSubject] = useState('');
  const [ccEmail, setCcEmail] = useState([]);
  const [bccEmail, setBccEmail] = useState([]);
  const [attachments, setAttachments] = useState([]);
  const [showCC, setShowCC] = useState(false);
  const [showBCC, setShowBCC] = useState(false);

  const [isTypingCC, setIsTypingCC] = useState(false);
  const [lastTypingTimeCC, setLastTypingTimeCC] = useState(0);

  const [isTypingBCC, setIsTypingBCC] = useState(false);
  const [lastTypingTimeBCC, setLastTypingTimeBCC] = useState(0);

  const [ccInput, setCCInput] = useState('');
  const [bccInput, setBCCInput] = useState('');

  const ccTypingInterval = 3000; //3 seconds
  const bccTypingInterval = 3000;

  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [savedRange, setSavedRange] = useState(null);

  const isCompanyTab = tab === 'company';

  const generateAIEmailContent = async () => {
    const res = await createAIEmail(item, isCompanyTab);
    if (res.success) {
      setAiTokens(aiTokensUsed + 1);
      const {
        content: {subject, body},
      } = res;
      setSubject(subject);
      if (editorRef.current) {
        const htmlContent = body.replace(/\n/g, '<br>');
        editorRef.current.innerHTML = htmlContent;
      }
    } else {
      setOutOfTokens(true);
    }
  };

  const writeAndSendEmail = async () => {
    let message = '';
    if (editorRef?.current) {
      message = editorRef.current.innerHTML.replace(/<br\s*\/?>/gi, '\n');
      message = message.replace(/&nbsp;/g, ' ');
    }

    let receiver = emailWriterData?.email;
    const res = await publishEmail(
      receiver,
      ccEmail,
      bccEmail,
      subject,
      message,
      isCompanyTab,
      company.id,
      attachments,
    );
    if (res.success) {
      setUserCredit(credit > 0 ? credit - 1 : 0);
      setMessageState(res.emailStatus);
    }
  };

  const handleSubjectChange = (event) => {
    setSubject(event.target.value);
  };

  const handleCCInput = (event) => {
    setIsTypingCC(true);
    setLastTypingTimeCC(Date.now());

    const email = event.target.value;
    if (REG_EXPS.emailAddress.test(email)) {
      setCCInput(event.target.value);
    }
  };

  const handleBCCInput = (event) => {
    setIsTypingBCC(true);
    setLastTypingTimeBCC(Date.now());

    const email = event.target.value;
    if (REG_EXPS.emailAddress.test(email)) {
      setBCCInput(event.target.value);
    }
  };

  const handleEnterKey = (event) => {
    if (event.key === 'Enter') {
      const email = event.target.value;
      if (REG_EXPS.emailAddress.test(email)) {
        setCcEmail([...ccEmail, event.target.value]);
        setCCInput('');
        setIsTypingCC(false);
      }
    }
  };

  const handleBCCEnterKey = (event) => {
    if (event.key === 'Enter') {
      const email = event.target.value;
      if (REG_EXPS.emailAddress.test(email)) {
        setBccEmail([...bccEmail, event.target.value]);
        setBCCInput('');
        setIsTypingBCC(false);
      }
    }
  };

  const handleSelect = () => {
    setCcEmail([...ccEmail, ccInput]);
    setCCInput('');
    setIsTypingCC(false);
  };

  const handleBCCSelect = () => {
    setBccEmail([...bccEmail, bccInput]);
    setBCCInput('');
    setIsTypingBCC(false);
  };

  const removeFromCCList = (cc) => {
    setCcEmail((prev) => prev.filter((c) => c !== cc));
  };

  const removeFromBCCList = (bcc) => {
    setBccEmail((prev) => prev.filter((c) => c !== bcc));
  };

  useEffect(() => {
    const checkIfTypingCC = setInterval(() => {
      if (isTypingCC && Date.now() - lastTypingTimeCC > ccTypingInterval) {
        setIsTypingCC(false);
      }
    }, ccTypingInterval);

    const checkIfTypingBCC = setInterval(() => {
      if (isTypingBCC && Date.now() - lastTypingTimeBCC > bccTypingInterval) {
        setIsTypingBCC(false);
      }
    }, bccTypingInterval);

    return () => {
      clearInterval(checkIfTypingCC);
      clearInterval(checkIfTypingBCC);
    };
  }, [isTypingCC, lastTypingTimeCC, isTypingBCC, lastTypingTimeBCC]);

  const saveCursorPosition = () => {
    const selection = window.getSelection();
    if (selection.rangeCount > 0) {
      setSavedRange(selection.getRangeAt(0));
    }
  };

  const handleEmojiClick = (result) => {
    const {emoji} = result;

    const editor = editorRef.current;
    if (editor && savedRange) {
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(savedRange);

      const range = savedRange;
      const emojiNode = document.createTextNode(emoji);
      range.insertNode(emojiNode);

      range.setStartAfter(emojiNode);
      range.setEndAfter(emojiNode);
      selection.removeAllRanges();
      selection.addRange(range);

      setShowEmojiPicker(false);
    }
  };

  const handleViewEmail = async () => {
    const response = await viewEmail(item.id);
    if (response?.success) {
      setToEmail(response.content);
      setIsHiddenEmail(false);
      setUserCredit(credit - 1);
    } else if (response?.msg === 'NOT_ENOUGH_CREDIT') {
      console.error(response.msg);
      setIsEmailEnabled(false);
    }
  };

  const openUpgradePlanPopup = () => {
    setUpgradePlanPopup(true);
    setPopupActive(true);
  };

  return (
    <>
      <div className={'email-fields'}>
        <div className={'email-to-field'}>
          <span className={'email-label'}>To: </span>
          {isHiddenEmail ? (
            <Button className={isEmailEnabled ? 'email-view-btn' : 'email-view-btn-disabled'} onClick={handleViewEmail}>
              <img src="/images/icons/email-small.svg" />
              <span>View Email</span>
            </Button>
          ) : (
            <span className={'email-address'}>{toEmail}</span>
          )}
          <div className={'email-cc-bcc'}>
            {!showCC && <span onClick={() => setShowCC(true)}>CC</span>}
            {!showBCC && <span onClick={() => setShowBCC(true)}>BCC</span>}
          </div>
        </div>
        {showCC && (
          <div className={'email-cc-field'}>
            <span className={'email-label'}>Cc: </span>
            <div className={'email-cc-list'}>
              {ccEmail.map((cc, index) => (
                <div className={`${'email-input-field'} ${'email-cc-selected'}`} key={`ccEmail-${index}`}>
                  <span>{cc}</span>
                  <img onClick={() => removeFromCCList(cc)} src="/images/icons/icon_close.svg" />
                </div>
              ))}
              <input
                className={`${'email-input-field'} ${'email-cc-email'}`}
                onChange={handleCCInput}
                onKeyPress={handleEnterKey}
              />
            </div>
            {!!ccInput && !isTypingCC ? (
              <div className={'email-cc-select'}>
                <span className={'email-cc-option'} onClick={handleSelect}>
                  {ccInput}
                </span>
              </div>
            ) : null}
          </div>
        )}
        {showBCC ? (
          <div className={'email-bcc-field'}>
            <span className={'email-label'}>Bcc: </span>
            <div className={'email-bcc-list'}>
              {bccEmail.map((bcc, index) => (
                <div className={`${'email-input-field'} ${'email-bcc-selected'}`} key={`bccEmail-${index}`}>
                  <span>{bcc}</span>
                  <img onClick={() => removeFromBCCList(bcc)} src="/images/icons/icon_close.svg" />
                </div>
              ))}
              <input
                className={`${'email-input-field'} ${'email-bcc-email'}`}
                onChange={handleBCCInput}
                onKeyPress={handleBCCEnterKey}
              />
            </div>
            {!!bccInput && !isTypingBCC ? (
              <div className={'email-bcc-select'}>
                <span className={'email-bcc-option'} onClick={handleBCCSelect}>
                  {bccInput}
                </span>
              </div>
            ) : null}
          </div>
        ) : null}
        <div className={'email-subject-field'}>
          <span className={'email-label'}>Subject: </span>
          <input type="text" value={subject} onChange={handleSubjectChange} />
        </div>
      </div>
      <div
        contentEditable={'true'}
        className={`email-text-content ${showEmailOptions && 'email-options-shown'}`}
        placeholder={'Write your message here...'}
        ref={editorRef}
        onBlur={saveCursorPosition}
      />
      {showEmailOptions && (
        <div className={'email-options'}>
          <div className={'email-ai-icebreaker'} onClick={generateAIEmailContent}>
            <img alt={'ai-icebreaker'} src={'/images/icons/sparkling-line.svg'} />
            <span>Generate AI Ice breaker</span>
          </div>
        </div>
      )}
      <div className={'email-action-buttons'}>
        <div className={'email-left-actions'}>
          <img alt={'attach-btn'} src={'/images/icons/attachment-line.svg'} />
          <img
            alt={'emoji-btn'}
            src={'/images/icons/emotion-line.svg'}
            onClick={() => setShowEmojiPicker(!showEmojiPicker)}
          />
        </div>
        <div className={'email-right-actions'}>
          <div className={'email-cancel'} onClick={handleBackBtn}>
            Cancel
          </div>
          {isEmailEnabled ? (
            <div className={'email-send'} onClick={writeAndSendEmail}>
              <span>Send</span>
              <img alt={'send-btn'} src={'/images/icons/send-plane-fill.svg'} />
            </div>
          ) : (
            <div className={'email-upgrade'} onClick={openUpgradePlanPopup}>
              Upgrade
            </div>
          )}
        </div>
        {showEmojiPicker ? (
          <div ref={emojiPickerRef}>
            <EmojiPicker
              className={'email-emoji-picker'}
              height={350}
              onEmojiClick={handleEmojiClick}
              previewConfig={{
                showPreview: false,
              }}
              reactionsDefaultOpen={true}
              skinTonesDisabled={true}
              width={300}
            />
          </div>
        ) : null}
      </div>
    </>
  );
}

EmailForm.propTypes = {
  handleBackBtn: PropTypes.func,
};
