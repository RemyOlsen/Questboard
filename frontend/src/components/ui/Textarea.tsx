import styled from "styled-components";
import { fieldStyles } from "../../styles/shared/fieldStyles";

const Textarea = styled.textarea`
  ${fieldStyles}

  min-height: 100px;
  resize: vertical;
  line-height: 1.5;
`;

export default Textarea;
